from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from typing import List
from datetime import datetime, date, timedelta
import uuid

from backend.app.core.config import settings
from backend.app.core.db import init_db, get_session, engine
from backend.app.models import Product, ProductPrice, News, Recommendation, Alert, Forecast, ProductLifecycle
from backend.app.core.db_seeder import seed_database
from backend.app.ai_service import analyze_product_realtime
import os
from dotenv import load_dotenv
import httpx
import asyncio
# pyrefly: ignore [missing-import]
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from fastapi import WebSocket, WebSocketDisconnect

load_dotenv()
NEWS_API_KEY = os.getenv("NEWS_API_KEY")
app = FastAPI(title=settings.PROJECT_NAME)
# Scheduler is initialized at module level below the fetch functions.
# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def on_startup():
    try:
        init_db()
        print("Database initialized successfully.")
        
        # Seed database with initial products if empty
        with Session(engine) as session:
            seed_database(session)
    except Exception as e:
        print(f"Database connection failed or seeding failed: {e}")
        
    # Start background scheduler for real-time data fetching
    try:
        scheduler.start()
        print("Scheduler started.")
    except Exception as e:
        print(f"Scheduler error: {e}")
    # Fetch news immediately on startup
    try:
        await fetch_news_data()
        print("Initial news fetch completed.")
    except Exception as e:
        print(f"Initial news fetch failed: {e}")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Pricle AI API", "status": "healthy"}

# --- PRODUCTS ENDPOINTS ---

from backend.app.products_catalog import get_all_products_with_live_prices, PRODUCTS_CATALOG, get_product_by_slug

def serialize_product(product: Product, session: Session) -> dict:
    """Format database Product model and related relationships to camelCase JSON."""
    # 1. Fetch latest prices
    prices = session.exec(
        select(ProductPrice)
        .where(ProductPrice.product_id == product.id)
        .order_by(ProductPrice.recorded_at.asc())
    ).all()
    
    # 2. Fetch recommendation
    rec = session.exec(
        select(Recommendation)
        .where(Recommendation.product_id == product.id)
        .order_by(Recommendation.created_at.desc())
    ).first()
    
    # 3. Fetch lifecycle
    lc = session.exec(
        select(ProductLifecycle)
        .where(ProductLifecycle.product_id == product.id)
        .order_by(ProductLifecycle.created_at.desc())
    ).first()
    
    # 4. Fetch forecasts
    fcs = session.exec(
        select(Forecast)
        .where(Forecast.product_id == product.id)
        .order_by(Forecast.forecast_horizon_days.asc())
    ).all()
    
    current_price = int(prices[-1].price) if prices else int(product.average_price_90d or 0)
    
    # Build price history
    history = []
    for p in prices:
        history.append({
            "date": p.recorded_at.strftime("%b %d"),
            "price": int(p.price)
        })
        
    for f in fcs:
        horizon_label = f"{f.forecast_horizon_days} days (Forecast)"
        history.append({
            "date": horizon_label,
            "price": int(f.predicted_price),
            "isForecast": True
        })
        
    rec_dict = {
        "decision": rec.decision if rec else "WAIT",
        "confidence": int(rec.confidence_percentage) if rec else 70,
        "reasoning": rec.reasoning_summary.split("; ") if rec and rec.reasoning_summary else ["Stable purchase environment."]
    }
    
    lc_dict = {
        "releaseDate": lc.release_date.strftime("%Y-%m-%d") if lc and lc.release_date else "",
        "ageDays": (datetime.utcnow().date() - lc.release_date).days if lc and lc.release_date else 30,
        "expectedReplacement": lc.successor_name if lc else "Q4 2026",
        "generationRoadmap": lc.generation_name.split(", ") if lc and lc.generation_name else ["Current Gen"],
        "status": lc.roadmap_phase if lc else "Active"
    }
    
    return {
        "id": str(product.id),
        "name": product.name,
        "slug": product.slug,
        "category": product.category,
        "brand": product.brand,
        "imageUrl": product.image_url,
        "currentPrice": current_price,
        "lowestPrice90d": int(product.lowest_price_90d) if product.lowest_price_90d is not None else int(current_price * 0.9),
        "highestPrice90d": int(product.highest_price_90d) if product.highest_price_90d is not None else int(current_price * 1.1),
        "averagePrice90d": int(product.average_price_90d) if product.average_price_90d is not None else int(current_price),
        "lowestPriceSeller": product.lowest_price_seller or "Tokopedia",
        "lowestPriceLink": product.lowest_price_link or "https://www.tokopedia.com",
        "economicImpact": product.economic_impact or "No immediate trade war or supply chain reports loaded.",
        "recommendation": rec_dict,
        "lifecycle": lc_dict,
        "priceHistory": history
    }

def save_analyzed_product_to_db(data: dict, session: Session) -> Product:
    """Save/update real-time AI product analysis data inside database."""
    slug = data["slug"]
    existing_product = session.exec(select(Product).where(Product.slug == slug)).first()
    if existing_product:
        session.delete(existing_product)
        session.commit()
        
    product = Product(
        id=uuid.uuid4(),
        name=data["name"],
        slug=data["slug"],
        category=data["category"],
        brand=data["brand"],
        description=data.get("description", f"AI real-time market analysis for {data['name']}"),
        image_url=data["imageUrl"],
        lowest_price_90d=float(data["lowestPrice90d"]),
        highest_price_90d=float(data["highestPrice90d"]),
        average_price_90d=float(data["averagePrice90d"]),
        lowest_price_seller=data.get("lowestPriceSeller"),
        lowest_price_link=data.get("lowestPriceLink"),
        economic_impact=data.get("economicImpact")
    )
    session.add(product)
    session.commit()
    session.refresh(product)
    
    now = datetime.utcnow()
    history_items = data.get("priceHistory", [])
    for idx, hist in enumerate(history_items):
        is_fc = hist.get("isForecast", False)
        if is_fc:
            label = hist.get("date", "30 days (Forecast)")
            try:
                days = int(label.split(" ")[0])
            except Exception:
                days = 30
            forecast_date = (now + timedelta(days=days)).date()
            fc = Forecast(
                id=uuid.uuid4(),
                product_id=product.id,
                forecast_date=forecast_date,
                predicted_price=float(hist["price"]),
                confidence_lower=float(hist["price"]) * 0.93,
                confidence_upper=float(hist["price"]) * 1.07,
                forecast_horizon_days=days
            )
            session.add(fc)
        else:
            past_days = (len([h for h in history_items if not h.get("isForecast")]) - 1 - idx) * 5
            recorded_time = now - timedelta(days=past_days)
            historical_price = ProductPrice(
                id=uuid.uuid4(),
                product_id=product.id,
                price=float(hist["price"]),
                currency="IDR",
                recorded_at=recorded_time
            )
            session.add(historical_price)
            
    rec_data = data.get("recommendation", {})
    reasoning_summary = "; ".join(rec_data.get("reasoning", [])) if isinstance(rec_data.get("reasoning"), list) else str(rec_data.get("reasoning", ""))
    rec = Recommendation(
        id=uuid.uuid4(),
        product_id=product.id,
        decision=rec_data.get("decision", "WAIT"),
        confidence_percentage=float(rec_data.get("confidence", 70)),
        reasoning_summary=reasoning_summary
    )
    session.add(rec)
    
    lc_data = data.get("lifecycle", {})
    try:
        release_date = datetime.strptime(lc_data.get("releaseDate", ""), "%Y-%m-%d").date()
    except Exception:
        release_date = (now - timedelta(days=int(lc_data.get("ageDays", 30)))).date()
        
    lc = ProductLifecycle(
        id=uuid.uuid4(),
        product_id=product.id,
        release_date=release_date,
        roadmap_phase=lc_data.get("status", "Active"),
        generation_name=", ".join(lc_data.get("generationRoadmap", [])) if isinstance(lc_data.get("generationRoadmap"), list) else str(lc_data.get("generationRoadmap", "")),
        successor_name=lc_data.get("expectedReplacement", "Next Gen")
    )
    session.add(lc)
    session.commit()
    session.refresh(product)
    return product

@app.get("/api/products")
def get_products(session: Session = Depends(get_session)):
    try:
        products = session.exec(select(Product)).all()
        if not products:
            return get_all_products_with_live_prices()
        return [serialize_product(p, session) for p in products]
    except Exception as e:
        print(f"Error querying DB products: {e}")
        return get_all_products_with_live_prices()

@app.get("/api/products/{slug}")
def get_product_by_slug(slug: str, session: Session = Depends(get_session)):
    try:
        product = session.exec(select(Product).where(Product.slug == slug)).first()
        if product:
            return serialize_product(product, session)
            
        # Try local catalog fallback
        live_prod = get_product_by_slug(slug)
        if live_prod:
            return live_prod
    except Exception as e:
        print(f"Error querying product slug: {e}")
        
    raise HTTPException(status_code=404, detail="Product not found")

@app.post("/api/products/analyze")
def create_product_analysis(payload: dict, session: Session = Depends(get_session)):
    """Scrape real-time news and use AI to create a comprehensive price analysis for any product."""
    query = payload.get("query")
    if not query:
        raise HTTPException(status_code=400, detail="Query parameter is required")
        
    try:
        # Run real-time RSS search and AI analysis
        analysis_data = analyze_product_realtime(query)
        # Persist to database
        db_product = save_analyzed_product_to_db(analysis_data, session)
        # Return fully formatted camelCase JSON
        return serialize_product(db_product, session)
    except Exception as e:
        print(f"Failed to analyze product: {e}")
        raise HTTPException(status_code=500, detail=f"AI product analysis failed: {str(e)}")

# --- NEWS & SENTIMENT ---

@app.get("/api/news")
async def get_news_intelligence():
    # If no live news cached yet, trigger a fetch
    if not LIVE_NEWS:
        try:
            await fetch_news_data()
        except Exception as e:
            print(f"On-demand news fetch failed: {e}")
    return LIVE_NEWS

# --- ALERTS CONFIGURATION ---

@app.post("/api/alerts", status_code=status.HTTP_201_CREATED)
def create_price_alert(alert_data: dict, session: Session = Depends(get_session)):
    # Simulates configuring a Telegram/Discord alert trigger
    return {
        "status": "success",
        "message": "Alert registered successfully",
        "alert": alert_data
    }
# ---------------- Real-Time Data Components ----------------

# Known product keywords for matching news to products
PRODUCT_KEYWORDS = {
    # --- GPU ---
    "RTX 5070": ["rtx 5070", "rtx5070", "geforce 5070"],
    "RTX 5090": ["rtx 5090", "rtx5090", "geforce 5090"],
    "RTX 5080": ["rtx 5080", "rtx5080", "geforce 5080"],
    "RTX 4060": ["rtx 4060", "rtx4060", "geforce 4060"],
    "RTX 4070 Super": ["rtx 4070", "4070 super"],
    "RTX 4080 Super": ["rtx 4080", "4080 super"],
    "RTX 4090": ["rtx 4090", "4090"],
    "RX 9070 XT": ["rx 9070", "rdna 4", "rdna4"],
    "RX 8800 XT": ["rx 8800"],
    "RX 7900 XTX": ["rx 7900", "7900 xtx"],
    "RX 7800 XT": ["rx 7800", "7800 xt"],
    "RX 7600": ["rx 7600"],
    "Arc B580": ["arc b580", "battlemage", "intel arc"],
    # --- CPU ---
    "Ryzen 9800X3D": ["9800x3d", "ryzen 7 9800"],
    "Ryzen 9600X": ["9600x", "ryzen 5 9600"],
    "Ryzen 5700X3D": ["5700x3d", "ryzen 7 5700"],
    "Ryzen 9 9950X": ["9950x", "ryzen 9 9950"],
    "Ultra 9 285K": ["285k", "arrow lake", "ultra 9"],
    "Ultra 7 265K": ["265k", "ultra 7"],
    "Core i5-14600K": ["14600k", "raptor lake"],
    "Core i7-14700K": ["14700k"],
    # --- RAM ---
    "DDR5 RAM": ["ddr5", "ddr5 ram", "ddr5-6000", "ddr5-7200"],
    "DDR4 RAM": ["ddr4", "ddr4 ram"],
    "G.Skill Trident Z5": ["trident z5", "g.skill"],
    "Corsair Dominator": ["dominator titanium", "corsair dominator"],
    "Kingston Fury": ["kingston fury", "fury beast", "fury renegade"],
    # --- SSD / Storage ---
    "Samsung 990 Pro": ["990 pro", "samsung 990"],
    "Samsung 990 EVO": ["990 evo"],
    "WD Black SN850X": ["sn850x", "wd black sn850"],
    "Crucial T700": ["crucial t700", "t700"],
    "Crucial T500": ["crucial t500", "t500"],
    "SK Hynix P41": ["hynix p41", "platinum p41"],
    "Seagate Barracuda": ["barracuda", "seagate hdd"],
    "WD Blue HDD": ["wd blue", "western digital blue"],
    # --- Monitor ---
    "LG UltraGear 27GP950": ["27gp950", "ultragear oled"],
    "Samsung Odyssey G9": ["odyssey g9", "samsung g9"],
    "ASUS ROG Swift PG27AQDM": ["pg27aqdm", "rog swift oled"],
    "Dell UltraSharp U2723QE": ["u2723qe", "dell ultrasharp"],
    "BenQ MOBIUZ": ["mobiuz", "benq gaming"],
    "Gigabyte M27Q": ["m27q", "gigabyte monitor"],
    # --- Motherboard ---
    "ASUS ROG X870E": ["x870e", "rog crosshair", "x870"],
    "MSI MEG Z890": ["z890", "msi meg z890"],
    "Gigabyte B650": ["b650", "gigabyte b650"],
    "ASRock B760M": ["b760", "asrock b760"],
    "ASUS ROG Z790": ["z790", "rog maximus"],
    # --- PSU ---
    "Corsair HX1500i": ["hx1500i", "corsair hx1500"],
    "Seasonic TX-1000": ["seasonic tx", "seasonic prime"],
    "MSI MEG Ai1300P": ["ai1300p", "msi meg psu"],
    "NZXT C1200": ["nzxt c1200"],
    "be quiet! Dark Power": ["dark power", "be quiet psu"],
    # --- Case ---
    "Lian Li O11": ["o11 dynamic", "lian li o11"],
    "NZXT H7 Flow": ["h7 flow", "nzxt h7"],
    "Fractal North": ["fractal north", "fractal design"],
    "Corsair 4000D": ["4000d airflow", "corsair 4000"],
    # --- Laptop ---
    "MacBook Pro M4": ["macbook pro", "m4 pro", "m4 max"],
    "MacBook Air M3": ["macbook air", "m3 air"],
    "ROG Zephyrus G16": ["zephyrus g16", "rog zephyrus"],
    "Lenovo Legion Pro 5": ["legion pro 5", "legion pro"],
    "Dell XPS": ["dell xps", "xps 13", "xps 15"],
    "ThinkPad X1 Carbon": ["thinkpad x1", "x1 carbon"],
    "ASUS TUF Gaming": ["tuf gaming", "tuf a15"],
    "HP Victus": ["hp victus"],
    "MSI Claw": ["msi claw"],
    "Razer Blade": ["razer blade"],
    "Framework Laptop": ["framework laptop"],
    # --- Peripherals ---
    "Logitech G Pro X": ["g pro x", "logitech g pro"],
    "Razer DeathAdder V3": ["deathadder v3", "razer deathadder"],
    "SteelSeries Arctis": ["arctis nova", "steelseries arctis"],
    "HyperX Cloud": ["hyperx cloud"],
    "Corsair K100": ["corsair k100", "k100 rgb"],
    # --- Brands & Manufacturers ---
    "NVIDIA": ["nvidia", "geforce", "blackwell", "jensen huang"],
    "AMD": ["amd", "radeon", "ryzen", "rdna", "lisa su"],
    "Intel": ["intel", "core ultra", "arrow lake", "pat gelsinger"],
    "Apple": ["apple", "macbook", "m4 chip", "m3 chip", "tim cook"],
    "Samsung": ["samsung electronics", "samsung semiconductor"],
    "SK Hynix": ["sk hynix", "hynix"],
    "Micron": ["micron", "crucial"],
    "TSMC": ["tsmc", "taiwan semiconductor"],
    "Qualcomm": ["qualcomm", "snapdragon"],
    "MediaTek": ["mediatek", "dimensity"],
    # --- Categories & General ---
    "GPU": ["gpu", "graphics card", "video card"],
    "CPU": ["cpu", "processor"],
    "RAM": ["ram", "memory module", "dram"],
    "SSD": ["ssd", "solid state", "nvme", "pcie gen5", "pcie gen4"],
    "HDD": ["hdd", "hard drive", "hard disk"],
    "Monitor": ["monitor", "display", "oled monitor", "gaming monitor"],
    "Motherboard": ["motherboard", "mainboard"],
    "PSU": ["psu", "power supply"],
    "Laptop": ["laptop", "notebook", "ultrabook"],
    "Peripherals": ["keyboard", "mouse", "headset", "gaming peripheral"],
    # --- Geopolitical / Economic ---
    "Trade War": ["trade war", "trade tension", "trade dispute"],
    "Tariffs": ["tariff", "import duty", "import tax", "customs duty"],
    "China-US Relations": ["china us", "us china", "china sanctions", "export controls"],
    "Taiwan Strait": ["taiwan strait", "china taiwan", "taiwan conflict"],
    "Semiconductor Policy": ["chips act", "semiconductor policy", "chip subsidy"],
    "Supply Chain": ["supply chain", "logistics", "shipping", "container rate"],
    "Currency": ["exchange rate", "dollar", "usd", "idr", "currency"],
    "Inflation": ["inflation", "consumer price", "cpi"],
    "Energy Crisis": ["energy crisis", "power grid", "electricity cost", "power shortage"],
    "Rare Earth": ["rare earth", "mineral", "mining", "cobalt", "lithium"],
    "Oil & Gas": ["oil price", "crude oil", "opec", "natural gas"],
    "War/Conflict": ["war", "conflict", "military", "invasion", "missile"],
}

# Sentiment keywords - expanded for geopolitical/economic coverage
POSITIVE_KEYWORDS = [
    "increase", "growth", "gain", "surge", "boost", "rise", "recover",
    "improve", "strong", "record", "breakthrough", "launch", "release",
    "innovation", "advance", "upgrade", "expand", "profit", "success",
    "milestone", "bullish", "optimistic", "exceed", "beat", "outperform",
    "discount", "sale", "cheaper", "affordable", "cut price", "deal",
    "peace", "ceasefire", "agreement", "cooperation", "partnership",
    "subsidy", "investment", "stimulus", "relief", "stabilize",
    "surplus", "abundance", "plentiful", "inventory high", "restock",
    "lower cost", "efficiency", "yield improvement", "mass production",
    "free trade", "deregulation", "tax cut", "reduced tariff"
]
NEGATIVE_KEYWORDS = [
    "decrease", "drop", "loss", "decline", "fall", "crash", "shortage",
    "delay", "tariff", "sanction", "ban", "restrict", "spike", "expensive",
    "overheating", "recall", "vulnerability", "hack", "breach", "lawsuit",
    "bearish", "pessimistic", "underperform", "miss", "warning", "risk",
    "inflation", "supply chain", "bottleneck", "scalp", "crisis",
    "war", "conflict", "invasion", "military", "missile", "attack",
    "embargo", "blockade", "shutdown", "strike", "protest", "riot",
    "recession", "downturn", "layoff", "bankruptcy", "default",
    "earthquake", "tsunami", "flood", "hurricane", "disaster",
    "shortage", "famine", "scarcity", "rationing", "hoarding",
    "export ban", "trade war", "retaliation", "countermeasure",
    "power outage", "blackout", "fire", "explosion", "contamination"
]

def analyze_sentiment(text: str) -> tuple:
    """Analyze sentiment of text and return (label, score)."""
    lowered = text.lower()
    pos_count = sum(1 for kw in POSITIVE_KEYWORDS if kw in lowered)
    neg_count = sum(1 for kw in NEGATIVE_KEYWORDS if kw in lowered)
    total = pos_count + neg_count
    if total == 0:
        return "Neutral", 0.0
    score = (pos_count - neg_count) / max(total, 1)
    if score > 0.2:
        return "Positive", round(min(score, 1.0), 2)
    elif score < -0.2:
        return "Negative", round(max(score, -1.0), 2)
    return "Neutral", round(score, 2)

def match_affected_products(text: str) -> list:
    """Match text against known product keywords."""
    lowered = text.lower()
    matched = []
    for product_name, keywords in PRODUCT_KEYWORDS.items():
        for kw in keywords:
            if kw in lowered:
                if product_name not in matched:
                    matched.append(product_name)
                break
    return matched[:6]  # Limit to 6 affected products

def determine_impact(sentiment_score: float, affected_count: int) -> str:
    """Determine news impact level."""
    if abs(sentiment_score) >= 0.6 or affected_count >= 4:
        return "High"
    elif abs(sentiment_score) >= 0.3 or affected_count >= 2:
        return "Medium"
    return "Low"

# Broadcast updates to all connected WebSocket clients
connections: set[WebSocket] = set()
LIVE_NEWS: list = []

async def broadcast_update():
    payload = {
        "products": get_all_products_with_live_prices(),
        "news": LIVE_NEWS,
    }
    dead_connections = set()
    for ws in connections:
        try:
            await ws.send_json(payload)
        except Exception:
            dead_connections.add(ws)
    connections.difference_update(dead_connections)

# Async fetch functions
async def fetch_news_data():
    """Fetch real-time tech news from Google News RSS (free, no API key required)."""
    global LIVE_NEWS
    import xml.etree.ElementTree as ET
    
    # Multiple search queries covering tech hardware AND geopolitical/economic factors
    rss_queries = [
        # --- Tech Hardware ---
        "NVIDIA+GPU+RTX",
        "AMD+Ryzen+Radeon",
        "Intel+CPU+processor",
        "semiconductor+chip+TSMC",
        "laptop+MacBook+gaming",
        "GPU+price+stock",
        "DDR5+RAM+memory+price",
        "SSD+NVMe+storage+price",
        # --- Geopolitical / Economic Impact on Hardware ---
        "trade+war+tariff+electronics",
        "US+China+sanctions+semiconductor",
        "Taiwan+TSMC+supply+chain",
        "government+policy+technology+import",
        "currency+exchange+rate+electronics",
        "supply+chain+disruption+chip",
        "rare+earth+minerals+mining",
    ]
    
    all_articles = []
    async with httpx.AsyncClient(follow_redirects=True) as client:
        # Primary: Google News RSS (free, no key)
        for query in rss_queries:
            try:
                rss_url = f"https://news.google.com/rss/search?q={query}&hl=en-US&gl=US&ceid=US:en"
                resp = await client.get(rss_url, timeout=15.0)
                if resp.status_code == 200:
                    root = ET.fromstring(resp.text)
                    channel = root.find("channel")
                    if channel:
                        items = channel.findall("item")[:5]
                        for item_el in items:
                            title_el = item_el.find("title")
                            link_el = item_el.find("link")
                            source_el = item_el.find("source")
                            pub_date_el = item_el.find("pubDate")
                            all_articles.append({
                                "title": title_el.text if title_el is not None else "Untitled",
                                "url": link_el.text if link_el is not None else "",
                                "source": {"name": source_el.text if source_el is not None else "Google News"},
                                "description": title_el.text if title_el is not None else "",
                                "publishedAt": pub_date_el.text if pub_date_el is not None else "",
                            })
            except Exception as e:
                print(f"Google News RSS fetch failed for '{query}': {e}")
        
        if all_articles:
            print(f"[NEWS] Got {len(all_articles)} articles from Google News RSS")
        
        # Secondary fallback: NewsAPI if key is available
        if not all_articles and NEWS_API_KEY:
            try:
                resp = await client.get(
                    "https://newsapi.org/v2/everything",
                    params={
                        "q": "GPU OR CPU OR NVIDIA OR AMD OR Intel OR semiconductor",
                        "language": "en",
                        "pageSize": 15,
                        "sortBy": "publishedAt",
                        "apiKey": NEWS_API_KEY,
                    },
                    timeout=15.0,
                )
                if resp.status_code == 200:
                    data = resp.json()
                    articles = data.get("articles", [])
                    all_articles.extend(articles)
                    print(f"[NEWS] Got {len(articles)} articles from NewsAPI")
            except Exception as e:
                print(f"NewsAPI fetch failed: {e}")

    # Deduplicate by title
    seen_titles = set()
    unique_articles = []
    for article in all_articles:
        title = (article.get("title") or "").strip()
        if title and title not in seen_titles and title != "[Removed]":
            seen_titles.add(title)
            unique_articles.append(article)

    # Convert to our news format with real sentiment analysis
    news_items = []
    for idx, article in enumerate(unique_articles[:15], start=1):
        title = article.get("title", "")
        description = article.get("description", "") or ""
        content = article.get("content", "") or ""
        full_text = f"{title} {description} {content}"

        sentiment, sentiment_score = analyze_sentiment(full_text)
        affected = match_affected_products(full_text)
        impact = determine_impact(sentiment_score, len(affected))

        # Parse source name
        source = article.get("source", {})
        if isinstance(source, dict):
            source_name = source.get("name", "Unknown")
        else:
            source_name = str(source) if source else "Unknown"

        news_items.append({
            "id": f"live-news-{idx}",
            "title": title,
            "source": source_name,
            "url": article.get("url", ""),
            "published_at": article.get("publishedAt", ""),
            "sentiment": sentiment,
            "sentimentScore": sentiment_score,
            "impact": impact,
            "affectedProducts": affected if affected else ["Technology"],
        })

    if news_items:
        LIVE_NEWS = news_items
        print(f"[OK] Fetched {len(news_items)} real-time news articles.")
    else:
        print("[WARN] No news articles fetched, keeping previous data.")

    await broadcast_update()

async def fetch_product_data():
    """Placeholder for real product data fetching."""
    # This would connect to real price APIs in production
    pass

# WebSocket endpoint for real-time updates
@app.websocket("/ws/updates")
async def ws_updates(ws: WebSocket):
    await ws.accept()
    connections.add(ws)
    # Send current data immediately upon connection
    await broadcast_update()
    try:
        while True:
            # Keep connection alive; client can send ping messages if needed
            await ws.receive_text()
    except WebSocketDisconnect:
        connections.discard(ws)
    except Exception as e:
        connections.discard(ws)
        print(f"WebSocket error: {e}")

# Schedule periodic fetch jobs (every 5 minutes for news)
scheduler = AsyncIOScheduler()
scheduler.add_job(fetch_news_data, "interval", minutes=5, id="news_fetch", replace_existing=True)
scheduler.add_job(fetch_product_data, "interval", minutes=5, id="product_fetch", replace_existing=True)
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
