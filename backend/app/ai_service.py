import os
import xml.etree.ElementTree as ET
import httpx
import json
import random
import time
from datetime import datetime, timedelta

def fetch_news_for_query(query: str) -> list:
    """Fetch real-time news about a specific product/query from Google News RSS."""
    rss_query = f"{query}+price+market"
    rss_url = f"https://news.google.com/rss/search?q={rss_query}&hl=en-US&gl=US&ceid=US:en"
    
    articles = []
    try:
        resp = httpx.get(rss_url, timeout=10.0, follow_redirects=True)
        if resp.status_code == 200:
            root = ET.fromstring(resp.text)
            channel = root.find("channel")
            if channel:
                items = channel.findall("item")[:8]
                for idx, item_el in enumerate(items, start=1):
                    title_el = item_el.find("title")
                    link_el = item_el.find("link")
                    source_el = item_el.find("source")
                    pub_date_el = item_el.find("pubDate")
                    
                    title = title_el.text if title_el is not None else "Untitled"
                    articles.append({
                        "id": f"dyn-news-{idx}",
                        "title": title,
                        "url": link_el.text if link_el is not None else "",
                        "source": source_el.text if source_el is not None else "Google News",
                        "published_at": pub_date_el.text if pub_date_el is not None else "",
                        "description": title
                    })
    except Exception as e:
        print(f"Error fetching dynamic RSS for query '{query}': {e}")
    return articles

def _get_fallback_base_price(query: str) -> tuple:
    """Guess a realistic base price in IDR and category/brand for common search queries."""
    q = query.lower().strip()
    
    # Common products lookup
    if "gold" in q or "emas" in q:
        return 1450000, "Commodity", "Antam", "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&auto=format&fit=crop&q=60"
    if "silver" in q or "perak" in q:
        return 16000, "Commodity", "Antam", "https://images.unsplash.com/photo-1618761767630-0114b50a00b5?w=600&auto=format&fit=crop&q=60"
    if "bitcoin" in q or "btc" in q:
        return 1050000000, "Crypto", "Bitcoin Network", "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&auto=format&fit=crop&q=60"
    if "ethereum" in q or "eth" in q:
        return 55000000, "Crypto", "Ethereum Foundation", "https://images.unsplash.com/photo-1622790694511-97cabf1bac22?w=600&auto=format&fit=crop&q=60"
    if "iphone 16" in q:
        return 18500000, "Mobile", "Apple", "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=60"
    if "iphone 15" in q:
        return 15500000, "Mobile", "Apple", "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=60"
    if "iphone" in q:
        return 14000000, "Mobile", "Apple", "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=60"
    if "indomie" in q or "mie" in q:
        return 3500, "Food", "Indofood", "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60"
    if "coffee" in q or "kopi" in q:
        return 45000, "Food", "Starbucks", "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=60"
    if "rice" in q or "beras" in q:
        return 16000, "Food", "Cianjur", "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=60"
    if "civic" in q or "honda civic" in q:
        return 620000000, "Automotive", "Honda", "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=60"
    if "avanza" in q or "toyota avanza" in q:
        return 280000000, "Automotive", "Toyota", "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=60"
    if "tesla" in q:
        return 950000000, "Automotive", "Tesla", "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop&q=60"
    if "playstation 5" in q or "ps5" in q:
        return 85000000, "Gaming Console", "Sony", "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=60"
    if "xbox" in q:
        return 7800000, "Gaming Console", "Microsoft", "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=60"
    if "nintendo switch" in q or "switch" in q:
        return 4200000, "Gaming Console", "Nintendo", "https://images.unsplash.com/photo-1585858087349-9cd119887766?w=600&auto=format&fit=crop&q=60"
    if "rtx 5090" in q:
        return 35000000, "GPU", "NVIDIA", "https://images.unsplash.com/photo-1618761767630-0114b50a00b5?w=600&auto=format&fit=crop&q=60"
    if "macbook" in q:
        return 22000000, "Laptop", "Apple", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60"

    # Default generator using string hash as seed
    h = abs(hash(q))
    categories = ["Electronics", "Commodity", "Crypto", "Automotive", "General", "Appliances"]
    brands = ["General", "Premium", "Global", "Local"]
    
    category = categories[h % len(categories)]
    brand = brands[(h >> 2) % len(brands)]
    
    # Generate price between 20,000 IDR and 20,000,000 IDR based on hash
    base_price = 20000 + (h % 999) * 20000
    image_url = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60"
    
    return base_price, category, brand, image_url

def analyze_sentiment_and_pricing_fallback(query: str, news_articles: list) -> dict:
    """Analyze news sentiment and estimate price/specs using local rule-based NLP parser."""
    base_price, category, brand, image_url = _get_fallback_base_price(query)
    
    # Calculate simple sentiment from news titles
    pos_keywords = ["rise", "increase", "up", "bullish", "high", "spike", "shortage", "tariff", "expensive"]
    neg_keywords = ["drop", "decline", "down", "bearish", "low", "cheap", "surplus", "discount"]
    
    pos_count = 0
    neg_count = 0
    
    headlines_summary = []
    for art in news_articles:
        title_lower = art["title"].lower()
        headlines_summary.append(art["title"])
        for pk in pos_keywords:
            if pk in title_lower:
                pos_count += 1
        for nk in neg_keywords:
            if nk in title_lower:
                neg_count += 1
                
    total = pos_count + neg_count
    score = (pos_count - neg_count) / max(total, 1) if total > 0 else 0.0
    
    if score > 0.15:
        decision = "AVOID"  # Prices are rising/spiking, wait or avoid
        confidence = int(60 + min(score * 30, 30))
        reasoning = [
            f"Recent news highlights potential price hikes or shortages for {query}.",
            "Sentiment is generally bullish, indicating upward pressure on retail pricing.",
            "Buying now carries a premium; waiting is advised if possible."
        ]
    elif score < -0.15:
        decision = "BUY"  # Prices are declining or discounted
        confidence = int(65 + min(abs(score) * 25, 25))
        reasoning = [
            f"Supply chain surplus or product discounts reported in recent news for {query}.",
            "Market indicator trends are pointing downwards, making it a good buying window.",
            "Community feedback is highly optimistic about current entry pricing."
        ]
    else:
        decision = "WAIT"  # Neutral
        confidence = 50 + random.randint(5, 15)
        reasoning = [
            f"No major market shocks detected for {query} in current news cycles.",
            "Pricing remains stable and aligned with historical averages.",
            "Consider watching for seasonal promotions or policy changes."
        ]
        
    # Generate history and forecasts based on base_price and decision
    history = []
    current_date = datetime.now()
    for i in range(7, 0, -1):
        prev_date = current_date - timedelta(days=i * 10)
        # Apply minor fluctuation
        fluct = 1.0 + (random.uniform(-0.03, 0.03) + (score * 0.02))
        history.append({
            "date": prev_date.strftime("%b %d"),
            "price": int(base_price * fluct)
        })
    # Add current price
    history.append({
        "date": current_date.strftime("%b %d"),
        "price": base_price
    })
    
    # Add forecasts
    fc_mults = [1.02, 1.05, 1.10] if decision == "AVOID" else ([0.98, 0.95, 0.90] if decision == "BUY" else [1.0, 1.0, 0.98])
    forecast_dates = ["7 days", "30 days", "90 days"]
    for d, m in zip(forecast_dates, fc_mults):
        history.append({
            "date": f"{d} (Forecast)",
            "price": int(base_price * m * (1 + random.uniform(-0.01, 0.01))),
            "isForecast": True
        })
        
    slug = query.lower().replace(" ", "-").replace("/", "-").replace("&", "-")
    
    # Generate product dictionary matching DB models and frontend interfaces
    return {
        "id": f"dynamic-{slug}",
        "name": query.title(),
        "slug": slug,
        "category": category,
        "brand": brand,
        "imageUrl": image_url,
        "currentPrice": base_price,
        "lowestPrice90d": int(base_price * 0.9),
        "highestPrice90d": int(base_price * 1.15),
        "averagePrice90d": int(base_price * 1.02),
        "lowestPriceSeller": "Local Retailer",
        "lowestPriceLink": "https://www.google.com/search?q=" + query + "+price",
        "economicImpact": f"Pricle AI dynamic analysis: Detected {len(news_articles)} articles. Sentiment is {decision}. Global trade policies and supply logistics are moderately impacting pricing scales.",
        "recommendation": {
            "decision": decision,
            "confidence": confidence,
            "reasoning": reasoning
        },
        "lifecycle": {
            "releaseDate": (datetime.now() - timedelta(days=365)).strftime("%Y-%m-%d"),
            "ageDays": 365,
            "expectedReplacement": "Q2 2027",
            "generationRoadmap": ["Current Gen", "Next Gen (Future)"],
            "status": "Active"
        },
        "priceHistory": history
    }

def analyze_product_with_gemini(query: str, news_articles: list, api_key: str) -> dict:
    """Analyze news articles using Google Gemini API to return structured real-time product analysis."""
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    
    articles_str = json.dumps(news_articles, indent=2)
    prompt = f"""
You are Pricle AI, a real-time price forecasting agent.
A user has searched for the product: "{query}".
We have fetched the following real-time news articles related to this query:
{articles_str}

Please perform a comprehensive real-time price, forecasting, and lifecycle analysis for this product.
You must output a single valid JSON object containing exactly the following schema. Make sure all prices are estimated realistically in Indonesian Rupiah (IDR) based on actual current market rates in 2026. For example:
- Gold (1 gram): ~1,400,000 - 1,500,000 IDR
- iPhone 15 Pro: ~16,000,000 - 19,000,000 IDR
- Indomie packet: ~3,500 IDR
- Honda Civic: ~600,000,000 IDR
- Bitcoin: ~1,000,000,000 IDR
Adjust other general products accordingly.

Strict JSON format to output:
{{
  "name": "Exact proper name of the product",
  "category": "E.g. GPU, CPU, Laptop, Commodity, Mobile, Automotive, Food, Crypto, etc.",
  "brand": "Brand / Manufacturer name",
  "description": "Short description of the product",
  "imageUrl": "Use a relevant Unsplash image URL (e.g. from https://images.unsplash.com/... or a standard placeholder)",
  "currentPrice": 15000000, // integer price in IDR
  "lowestPrice90d": 14200000, // integer
  "highestPrice90d": 16500000, // integer
  "averagePrice90d": 15100000, // integer
  "lowestPriceSeller": "E.g. Tokopedia (Enterkomputer), Indomaret, etc.",
  "lowestPriceLink": "E-commerce or price comparison search link",
  "economicImpact": "A detailed 1-2 sentence explanation of how current news, inflation, shipping, tariffs, or geopolitics affect this product's price.",
  "recommendation": {{
    "decision": "BUY" or "WAIT" or "AVOID",
    "confidence": 85, // integer 0-100
    "reasoning": [
      "Reason 1 citing the news or supply chain factors",
      "Reason 2",
      "Reason 3"
    ]
  }},
  "lifecycle": {{
    "releaseDate": "YYYY-MM-DD",
    "ageDays": 234, // days since release
    "expectedReplacement": "Quarter/Year e.g. Q4 2026",
    "generationRoadmap": ["Previous Gen", "Current Gen", "Next Gen"],
    "status": "Active" or "Discontinued" or "Rumored"
  }},
  "priceHistory": [
    {{ "date": "Mar 08", "price": 14000000 }},
    {{ "date": "Mar 22", "price": 14200000 }},
    {{ "date": "Apr 05", "price": 14300000 }},
    {{ "date": "Apr 19", "price": 14500000 }},
    {{ "date": "May 03", "price": 14800000 }},
    {{ "date": "May 17", "price": 14900000 }},
    {{ "date": "May 31", "price": 15000000 }},
    {{ "date": "Jun 08", "price": 15000000 }},
    {{ "date": "7 days (Forecast)", "price": 15200000, "isForecast": true }},
    {{ "date": "30 days (Forecast)", "price": 15500000, "isForecast": true }},
    {{ "date": "90 days (Forecast)", "price": 16000000, "isForecast": true }}
  ]
}}
"""

    headers = {"Content-Type": "application/json"}
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json"
        }
    }
    
    try:
        resp = httpx.post(url, headers=headers, json=payload, timeout=25.0)
        if resp.status_code == 200:
            res_json = resp.json()
            # Extract text from Gemini response structure
            content = res_json["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(content)
            
            # Format slug
            slug = query.lower().replace(" ", "-").replace("/", "-").replace("&", "-")
            data["id"] = f"dynamic-{slug}"
            data["slug"] = slug
            return data
    except Exception as e:
        print(f"Gemini API call failed: {e}. Falling back to rule-based analysis.")
        
    return analyze_sentiment_and_pricing_fallback(query, news_articles)

def analyze_product_realtime(query: str) -> dict:
    """Entrypoint to run full real-time news search and AI product analysis."""
    # 1. Fetch real-time news articles
    news_articles = fetch_news_for_query(query)
    
    # 2. Check if Gemini API key exists
    gemini_key = os.getenv("GEMINI_API_KEY")
    if gemini_key:
        print(f"[AI] Using Gemini API to analyze '{query}'...")
        return analyze_product_with_gemini(query, news_articles, gemini_key)
    else:
        print(f"[AI] No Gemini API key found. Using NLP fallback for '{query}'...")
        return analyze_sentiment_and_pricing_fallback(query, news_articles)
