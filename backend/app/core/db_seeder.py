from sqlmodel import Session, select
from backend.app.models import Product, ProductPrice, Recommendation, ProductLifecycle, Forecast
from backend.app.products_catalog import PRODUCTS_CATALOG
from datetime import datetime, date
import uuid
import json

def parse_date_str(date_str: str) -> date:
    """Parse date strings like '2025-02-15' into date objects. Fallback if needed."""
    try:
        return datetime.strptime(date_str, "%Y-%m-%d").date()
    except Exception:
        return date.today()

def seed_database(session: Session):
    """Seed the database with standard products from products_catalog if empty."""
    # Check if we already have products
    existing_product_count = session.exec(select(Product)).first()
    if existing_product_count:
        print("[SEED] Database already contains products. Skipping seed.")
        return

    print("[SEED] Seeding database with initial products catalog...")
    
    for slug, item in PRODUCTS_CATALOG.items():
        try:
            # 1. Create Product
            product = Product(
                id=uuid.uuid4(),
                name=item["name"],
                slug=item["slug"],
                category=item["category"],
                brand=item["brand"],
                description=item.get("description", f"AI-monitored price index for {item['name']}"),
                image_url=item["imageUrl"],
                lowest_price_90d=float(item.get("lowestPrice90d", item["currentPrice"] * 0.9)),
                highest_price_90d=float(item.get("highestPrice90d", item["currentPrice"] * 1.1)),
                average_price_90d=float(item.get("averagePrice90d", item["currentPrice"])),
                lowest_price_seller=item.get("lowestPriceSeller", "Tokopedia"),
                lowest_price_link=item.get("lowestPriceLink", "https://www.tokopedia.com"),
                economic_impact=item.get("economicImpact", "No economic impact reports loaded.")
            )
            session.add(product)
            session.commit()
            session.refresh(product)

            # 2. Add current price
            current_price = ProductPrice(
                id=uuid.uuid4(),
                product_id=product.id,
                price=float(item["currentPrice"]),
                currency="IDR",
                recorded_at=datetime.utcnow()
            )
            session.add(current_price)

            # 3. Add Recommendation
            rec_data = item.get("recommendation", {})
            reasoning_summary = "; ".join(rec_data.get("reasoning", [])) if isinstance(rec_data.get("reasoning"), list) else str(rec_data.get("reasoning", ""))
            rec = Recommendation(
                id=uuid.uuid4(),
                product_id=product.id,
                decision=rec_data.get("decision", "WAIT"),
                confidence_percentage=float(rec_data.get("confidence", 70)),
                reasoning_summary=reasoning_summary
            )
            session.add(rec)

            # 4. Add ProductLifecycle
            lc_data = item.get("lifecycle", {})
            release_date = parse_date_str(lc_data.get("releaseDate", "2024-01-01"))
            # Generation roadmap serialized as JSON or joined string in successor/generation fields
            lc = ProductLifecycle(
                id=uuid.uuid4(),
                product_id=product.id,
                release_date=release_date,
                roadmap_phase=lc_data.get("status", "Active"),
                generation_name=", ".join(lc_data.get("generationRoadmap", [])) if isinstance(lc_data.get("generationRoadmap"), list) else str(lc_data.get("generationRoadmap", "")),
                successor_name=lc_data.get("expectedReplacement", "Next Gen")
            )
            session.add(lc)

            # 5. Add simulated price history (e.g. 7 points of history, and 3 points of forecast)
            # We'll generate dynamic entries
            base = item["currentPrice"]
            decision = rec_data.get("decision", "WAIT")
            
            # Simple multiplier generation matching products_catalog.py
            if decision == "BUY":
                multipliers = [1.15, 1.12, 1.08, 1.05, 1.02, 1.01]
                forecast_mult = [0.98, 0.96, 0.95]
            elif decision == "WAIT":
                multipliers = [0.94, 0.95, 0.96, 0.97, 0.98, 0.99]
                forecast_mult = [0.99, 0.96, 0.92]
            else:
                multipliers = [1.10, 1.08, 1.06, 1.04, 1.03, 1.02]
                forecast_mult = [1.06, 1.18, 1.14]

            # Historic prices (points in the past)
            now = datetime.utcnow()
            for idx, mult in enumerate(multipliers):
                recorded_time = now - timedelta_days(30 - (idx * 5))
                historical_price = ProductPrice(
                    id=uuid.uuid4(),
                    product_id=product.id,
                    price=float(round(base * mult)),
                    currency="IDR",
                    recorded_at=recorded_time
                )
                session.add(historical_price)

            # Forecasts (7d, 30d, 90d)
            forecast_horizons = [7, 30, 90]
            for mult, horizon in zip(forecast_mult, forecast_horizons):
                forecast_date = (now + timedelta_days(horizon)).date()
                predicted = float(round(base * mult))
                fc = Forecast(
                    id=uuid.uuid4(),
                    product_id=product.id,
                    forecast_date=forecast_date,
                    predicted_price=predicted,
                    confidence_lower=predicted * 0.93,
                    confidence_upper=predicted * 1.07,
                    forecast_horizon_days=horizon
                )
                session.add(fc)
                
            session.commit()
        except Exception as e:
            print(f"[SEED] Error seeding product {item['name']}: {e}")
            session.rollback()
            
    print("[SEED] Seeding completed.")

def timedelta_days(days: int):
    """Helper to get timedelta."""
    import datetime
    return datetime.timedelta(days=days)
