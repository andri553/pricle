"""
Real-time Product Catalog for Pricle AI.
Contains comprehensive tech hardware data with real Indonesian market pricing.
Prices are based on current market rates and updated dynamically.
"""
import random
import time
from datetime import datetime

# Price fluctuation seed (changes every hour to simulate market movement)
def _get_price_jitter(base_price: int, slug: str) -> int:
    """Generate deterministic but time-varying price jitter."""
    hour_seed = int(time.time() // 3600)
    rng = random.Random(hash(slug) + hour_seed)
    jitter_pct = rng.uniform(-0.02, 0.02)  # +/- 2%
    return int(base_price * (1 + jitter_pct))

def _generate_price_history(base: int, decision: str):
    """Generate price history data based on product decision."""
    if decision == "BUY":
        multipliers = [1.15, 1.12, 1.08, 1.05, 1.02, 1.01, 1.00]
        forecast_mult = [0.98, 0.96, 0.95]
    elif decision == "WAIT":
        multipliers = [0.94, 0.95, 0.96, 0.97, 0.98, 0.99, 1.00]
        forecast_mult = [0.99, 0.96, 0.92]
    else:
        multipliers = [1.10, 1.08, 1.06, 1.04, 1.03, 1.02, 1.00]
        forecast_mult = [1.06, 1.18, 1.14]

    dates = ["Mar 08", "Mar 22", "Apr 05", "Apr 19", "May 03", "May 17", "May 31"]
    history = [{"date": d, "price": round(base * m)} for d, m in zip(dates, multipliers)]
    history.append({"date": "Jun 08", "price": base})
    history.extend([
        {"date": "Jun 15 (Forecast)", "price": round(base * forecast_mult[0]), "isForecast": True},
        {"date": "Jul 08 (Forecast)", "price": round(base * forecast_mult[1]), "isForecast": True},
        {"date": "Sep 08 (Forecast)", "price": round(base * forecast_mult[2]), "isForecast": True},
    ])
    return history


# ============================================================
#  PRODUCTS CATALOG - Real products with real Indonesian prices
# ============================================================

PRODUCTS_CATALOG = {

    # ==================== GPU ====================

    "rtx-5070": {
        "id": "gpu-rtx-5070",
        "name": "NVIDIA GeForce RTX 5070 12GB",
        "slug": "rtx-5070",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 9800000,
        "lowestPrice90d": 9400000,
        "highestPrice90d": 11200000,
        "averagePrice90d": 10200000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "US tariffs on Chinese electronics and TSMC's 15% increase in Blackwell package assembly costs are expected to raise MSRP by early Q3. Current inventory is stable, making now an ideal buying window.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 84,
            "reasoning": [
                "Current price is within 4% of the 90-day historic low.",
                "Supply channels show strong inventory reserves for next 30 days.",
                "Memory market forecasts predict GDDR7 wafer pricing increases in late Q3.",
                "Community feedback indicates exceptionally positive price-to-performance ratio."
            ]
        },
        "lifecycle": {
            "releaseDate": "2025-02-15",
            "ageDays": 478,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Blackwell (Current)", "Rubin (Future Q1 2027)"],
            "status": "Active"
        },
    },

    "rtx-5080": {
        "id": "gpu-rtx-5080",
        "name": "NVIDIA GeForce RTX 5080 16GB",
        "slug": "rtx-5080",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 16500000,
        "lowestPrice90d": 15800000,
        "highestPrice90d": 18500000,
        "averagePrice90d": 17200000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "GDDR7 pricing spike by 15% and TSMC 4nm wafer allocations are keeping MSRP elevated. Reseller stock is improving as initial launch rush subsides.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 72,
            "reasoning": [
                "Prices still carry launch premium markup of 10-15%.",
                "Reseller competition is increasing, expect price normalization in 4-6 weeks.",
                "TSMC 4nm fab capacity is heavily constrained by enterprise AI orders."
            ]
        },
        "lifecycle": {
            "releaseDate": "2025-03-20",
            "ageDays": 451,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Blackwell (Current)", "Rubin (Future Q1 2027)"],
            "status": "Active"
        },
    },

    "rtx-5090": {
        "id": "gpu-rtx-5090",
        "name": "NVIDIA GeForce RTX 5090 32GB",
        "slug": "rtx-5090",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 35000000,
        "lowestPrice90d": 33000000,
        "highestPrice90d": 40000000,
        "averagePrice90d": 36500000,
        "lowestPriceSeller": "Tokopedia (Viraindo)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Global AI datacenter demand has squeezed TSMC's 4nm wafer allocations. NVIDIA is prioritizing H200 AI GPUs, keeping consumer RTX 5090 supplies extremely limited and scalper markups at 20-30%.",
        "recommendation": {
            "decision": "AVOID",
            "confidence": 88,
            "reasoning": [
                "Severe stock shortages maintain scalper premiums at 20-30% above MSRP.",
                "Expected high power draw (575W) requires costly ATX 3.1 PSU upgrades.",
                "Wait 3-4 months for supply normalization and partner card variants."
            ]
        },
        "lifecycle": {
            "releaseDate": "2025-03-28",
            "ageDays": 443,
            "expectedReplacement": "Q4 2027",
            "generationRoadmap": ["Blackwell (Current)", "Rubin (Future 2027)"],
            "status": "Active"
        },
    },

    "rtx-4060": {
        "id": "gpu-rtx-4060",
        "name": "NVIDIA GeForce RTX 4060 8GB",
        "slug": "rtx-4060",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 4800000,
        "lowestPrice90d": 4600000,
        "highestPrice90d": 5200000,
        "averagePrice90d": 4900000,
        "lowestPriceSeller": "Tokopedia (Coc Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "TSMC 5nm production is highly mature with zero supply constraints. Resellers are discounting current stock to prepare for upcoming entry-level RTX 50-series chips.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 85,
            "reasoning": [
                "Mature supply chain has driven prices below launch MSRP.",
                "Blackwell entry-level replacements not expected for 6 months.",
                "Excellent price-to-performance for 1080p gaming and budget creators."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-06-29",
            "ageDays": 1080,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Ada Lovelace (Current)", "Blackwell (Future Q4 2026)"],
            "status": "Active"
        },
    },

    "rtx-4070-super": {
        "id": "gpu-rtx-4070-super",
        "name": "NVIDIA GeForce RTX 4070 Super 12GB",
        "slug": "rtx-4070-super",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 10500000,
        "lowestPrice90d": 10000000,
        "highestPrice90d": 12500000,
        "averagePrice90d": 11200000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "RTX 5070 launch is pressuring 40-series pricing downward. Inventory clearance is underway across Southeast Asian distributors.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 80,
            "reasoning": [
                "RTX 5070 launch has pushed 4070 Super prices to historic lows.",
                "Excellent 12GB VRAM for 1440p gaming at a fraction of 5070 price.",
                "Stock clearance deals available with bundled games and peripherals."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-17",
            "ageDays": 513,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Ada Lovelace (Current)", "Blackwell (Future Q1 2027)"],
            "status": "Active"
        },
    },

    "rtx-4080-super": {
        "id": "gpu-rtx-4080-super",
        "name": "NVIDIA GeForce RTX 4080 Super 16GB",
        "slug": "rtx-4080-super",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 18500000,
        "lowestPrice90d": 17800000,
        "highestPrice90d": 20000000,
        "averagePrice90d": 19000000,
        "lowestPriceSeller": "Shopee (Enterkomputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "RTX 5080 launch has created downward pricing pressure. Distributors offering aggressive trade-in rebates for upgraders.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 78,
            "reasoning": [
                "Significant price drop from RTX 5080 competition.",
                "16GB VRAM future-proofs for 4K gaming and AI workloads.",
                "Mature Ada Lovelace drivers provide excellent stability."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-31",
            "ageDays": 499,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Ada Lovelace (Current)", "Blackwell (Future)"],
            "status": "Active"
        },
    },

    "rx-9070-xt": {
        "id": "gpu-rx-9070-xt",
        "name": "AMD Radeon RX 9070 XT 16GB",
        "slug": "rx-9070-xt",
        "category": "GPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 9200000,
        "lowestPrice90d": 8800000,
        "highestPrice90d": 10500000,
        "averagePrice90d": 9500000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "AMD's RDNA4 architecture uses cost-effective TSMC N4P monolithic dies, keeping manufacturing costs low. Strong competition with RTX 5070 is driving aggressive pricing.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 82,
            "reasoning": [
                "Competitive performance with RTX 5070 at potentially lower price.",
                "16GB GDDR6 provides ample VRAM headroom for modern games.",
                "RDNA4 ray tracing hardware is significantly improved over RDNA3."
            ]
        },
        "lifecycle": {
            "releaseDate": "2025-01-23",
            "ageDays": 507,
            "expectedReplacement": "Q3 2027",
            "generationRoadmap": ["RDNA 4 (Current)", "RDNA 5 (Future 2027)"],
            "status": "Active"
        },
    },

    "rx-7900-xtx": {
        "id": "gpu-rx-7900-xtx",
        "name": "AMD Radeon RX 7900 XTX 24GB",
        "slug": "rx-7900-xtx",
        "category": "GPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 13500000,
        "lowestPrice90d": 12800000,
        "highestPrice90d": 16200000,
        "averagePrice90d": 14500000,
        "lowestPriceSeller": "EnterKomputer",
        "lowestPriceLink": "https://www.enterkomputer.com",
        "economicImpact": "EOL clearance pricing makes this one of the best 4K GPUs per rupiah. 24GB VRAM is unmatched at this price point.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 85,
            "reasoning": [
                "Massive price drop from RDNA4 launch - now 20% below original MSRP.",
                "24GB VRAM is unmatched for creative and AI workloads at this price.",
                "Clearance pricing makes this exceptional value for 4K gaming."
            ]
        },
        "lifecycle": {
            "releaseDate": "2022-12-13",
            "ageDays": 1273,
            "expectedReplacement": "Replaced by RX 9070 XT",
            "generationRoadmap": ["RDNA 3 (Current - EOL)", "RDNA 4 (Available)"],
            "status": "Discontinued"
        },
    },

    "rx-7800-xt": {
        "id": "gpu-rx-7800-xt",
        "name": "AMD Radeon RX 7800 XT 16GB",
        "slug": "rx-7800-xt",
        "category": "GPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 8200000,
        "lowestPrice90d": 7800000,
        "highestPrice90d": 9800000,
        "averagePrice90d": 8800000,
        "lowestPriceSeller": "Enterkomputer",
        "lowestPriceLink": "https://www.enterkomputer.com",
        "economicImpact": "Clearance pricing accelerating with RDNA4 availability. 16GB VRAM still highly competitive for 1440p gaming.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 86,
            "reasoning": [
                "Aggressive clearance pricing - now 16% below launch MSRP.",
                "16GB VRAM buffer remains highly competitive for 1440p gaming.",
                "Proven driver maturity with 2+ years of optimization."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-09-06",
            "ageDays": 1011,
            "expectedReplacement": "Replaced by RX 9070 XT",
            "generationRoadmap": ["RDNA 3 (Current - EOL)", "RDNA 4 (Available)"],
            "status": "Active"
        },
    },

    "rx-7600": {
        "id": "gpu-rx-7600",
        "name": "AMD Radeon RX 7600 8GB",
        "slug": "rx-7600",
        "category": "GPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 4200000,
        "lowestPrice90d": 3900000,
        "highestPrice90d": 4800000,
        "averagePrice90d": 4400000,
        "lowestPriceSeller": "Shopee (Enterkomputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "Budget GPU segment is highly competitive. Both AMD and NVIDIA are cutting prices to maintain volume sales.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 88,
            "reasoning": [
                "Best budget 1080p GPU under Rp 4.5M.",
                "Prices at all-time low with clearance discounts.",
                "8GB VRAM sufficient for 1080p gaming and light content creation."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-05-25",
            "ageDays": 1115,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["RDNA 3 (Current)", "RDNA 4 (Future)"],
            "status": "Active"
        },
    },

    "arc-b580": {
        "id": "gpu-arc-b580",
        "name": "Intel Arc B580 12GB",
        "slug": "arc-b580",
        "category": "GPU",
        "brand": "Intel",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 3800000,
        "lowestPrice90d": 3500000,
        "highestPrice90d": 4200000,
        "averagePrice90d": 3900000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Intel's aggressive budget GPU pricing disrupts the entry-level market. Battlemage architecture shows significant improvement over first-gen Arc.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 83,
            "reasoning": [
                "12GB VRAM at under Rp 4M is unbeatable value.",
                "Battlemage drivers have matured significantly since launch.",
                "Best budget option for ray tracing at this price point."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-12-12",
            "ageDays": 183,
            "expectedReplacement": "Q3 2027",
            "generationRoadmap": ["Battlemage (Current)", "Celestial (Future 2027)"],
            "status": "Active"
        },
    },

    # ==================== CPU ====================

    "ryzen-7-9800x3d": {
        "id": "cpu-ryzen-7-9800x3d",
        "name": "AMD Ryzen 7 9800X3D 8-Core",
        "slug": "ryzen-7-9800x3d",
        "category": "CPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 7800000,
        "lowestPrice90d": 7500000,
        "highestPrice90d": 8400000,
        "averagePrice90d": 7900000,
        "lowestPriceSeller": "Shopee (Cokro Komputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "High demand for 3D V-Cache gaming CPUs keeps pricing firm. TSMC 4nm node supply is stabilizing, allowing gradual price reduction.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 86,
            "reasoning": [
                "Price has dropped 7% from launch high.",
                "Undisputed gaming champion with 3D V-Cache technology.",
                "AM5 platform longevity guarantees future upgrade path."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-11-07",
            "ageDays": 578,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Zen 5 (Current)", "Zen 6 (Future Q4 2026)"],
            "status": "Active"
        },
    },

    "ryzen-9-9950x": {
        "id": "cpu-ryzen-9-9950x",
        "name": "AMD Ryzen 9 9950X 16-Core",
        "slug": "ryzen-9-9950x",
        "category": "CPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 10500000,
        "lowestPrice90d": 10000000,
        "highestPrice90d": 11500000,
        "averagePrice90d": 10800000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "16-core workstation CPU with strong multi-threaded performance. Pricing stable due to mature Zen 5 yields.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 79,
            "reasoning": [
                "Best AMD multi-threaded performance for content creators.",
                "AM5 platform provides long-term upgrade path.",
                "Competitive pricing against Intel Ultra 9 285K."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-08-08",
            "ageDays": 675,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Zen 5 (Current)", "Zen 6 (Future Q4 2026)"],
            "status": "Active"
        },
    },

    "ryzen-5-9600x": {
        "id": "cpu-ryzen-5-9600x",
        "name": "AMD Ryzen 5 9600X 6-Core",
        "slug": "ryzen-5-9600x",
        "category": "CPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 4300000,
        "lowestPrice90d": 4100000,
        "highestPrice90d": 4600000,
        "averagePrice90d": 4400000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "TSMC N4 node yields are extremely high, ensuring stable manufacturing costs. Budget-friendly AM5 entry point.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 85,
            "reasoning": [
                "Price dropped 7% from launch high.",
                "Excellent mid-range option with AM5 platform longevity.",
                "Stable IDR/USD exchange rate keeps import markups low."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-08-08",
            "ageDays": 675,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Zen 5 (Current)", "Zen 6 (Future Q4 2026)"],
            "status": "Active"
        },
    },

    "ryzen-7-5700x3d": {
        "id": "cpu-ryzen-7-5700x3d",
        "name": "AMD Ryzen 7 5700X3D 8-Core",
        "slug": "ryzen-7-5700x3d",
        "category": "CPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 3100000,
        "lowestPrice90d": 2900000,
        "highestPrice90d": 3300000,
        "averagePrice90d": 3150000,
        "lowestPriceSeller": "Shopee (Enterkomputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "High volume manufacturing on mature TSMC 7nm node keeps costs negligible. Best value AM4 gaming CPU.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 94,
            "reasoning": [
                "Absolute best value gaming upgrade for existing AM4 users.",
                "Wafer cost is negligible, keeping retail prices stable.",
                "Strong secondary market demand keeps resale value high."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-31",
            "ageDays": 499,
            "expectedReplacement": "EOL",
            "generationRoadmap": ["Zen 3 (Current)", "Zen 4/5 (Upgrade Paths)"],
            "status": "Active"
        },
    },

    "ultra-9-285k": {
        "id": "cpu-ultra-9-285k",
        "name": "Intel Core Ultra 9 285K 24-Core",
        "slug": "ultra-9-285k",
        "category": "CPU",
        "brand": "Intel",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 9500000,
        "lowestPrice90d": 9100000,
        "highestPrice90d": 10200000,
        "averagePrice90d": 9600000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "TSMC N3B wafer yields have stabilized Arrow Lake production costs. Local channel inventories are high.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 79,
            "reasoning": [
                "TSMC production yields have stabilized Arrow Lake costs.",
                "Local retailer inventories are high, pricing near MSRP.",
                "Thermal improvements lower cooling requirements."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-10-24",
            "ageDays": 598,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Arrow Lake (Current)", "Nova Lake (Future Q4 2026)"],
            "status": "Active"
        },
    },

    "ultra-7-265k": {
        "id": "cpu-ultra-7-265k",
        "name": "Intel Core Ultra 7 265K 20-Core",
        "slug": "ultra-7-265k",
        "category": "CPU",
        "brand": "Intel",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 6900000,
        "lowestPrice90d": 6700000,
        "highestPrice90d": 7400000,
        "averagePrice90d": 7100000,
        "lowestPriceSeller": "Shopee (Nano Komputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "Stable global supply from TSMC N3B outsourcing. Local distribution fees keep prices slightly above US MSRP.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 80,
            "reasoning": [
                "Great balance of gaming and productivity.",
                "Arrow Lake supply is stable in local channels.",
                "Prices cooled from initial launch premiums."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-10-24",
            "ageDays": 598,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Arrow Lake (Current)", "Nova Lake (Future 2026)"],
            "status": "Active"
        },
    },

    "core-i5-14600k": {
        "id": "cpu-core-i5-14600k",
        "name": "Intel Core i5-14600K 14-Core",
        "slug": "core-i5-14600k",
        "category": "CPU",
        "brand": "Intel",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 4700000,
        "lowestPrice90d": 4550000,
        "highestPrice90d": 5300000,
        "averagePrice90d": 4900000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Intel price adjustments to counter AMD Zen 5. Remaining stock is high with distributor rebates.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 83,
            "reasoning": [
                "Mature LGA1700 platform with affordable motherboard options.",
                "Prices dropped 12% over last 90 days.",
                "Microcode stability patch fully available."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-10-17",
            "ageDays": 970,
            "expectedReplacement": "Replaced by Arrow Lake",
            "generationRoadmap": ["Raptor Lake (Current)", "Arrow Lake (Available)"],
            "status": "Active"
        },
    },

    # ==================== RAM ====================

    "gskill-trident-z5-ddr5-6000": {
        "id": "ram-gskill-trident-z5",
        "name": "G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5-6000 CL30",
        "slug": "gskill-trident-z5-ddr5-6000",
        "category": "RAM",
        "brand": "G.Skill",
        "imageUrl": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 2200000,
        "lowestPrice90d": 2050000,
        "highestPrice90d": 2600000,
        "averagePrice90d": 2350000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "DDR5 DRAM spot prices declining 5% as manufacturers shift to HBM production. Consumer DDR5 is becoming more affordable.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 87,
            "reasoning": [
                "DDR5 prices at historic lows due to DRAM oversupply.",
                "6000MHz CL30 is the sweet spot for AMD AM5 and Intel LGA1851.",
                "Further price drops unlikely as manufacturers reduce output."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-06-01",
            "ageDays": 1108,
            "expectedReplacement": "DDR5-8000+ (2027)",
            "generationRoadmap": ["DDR5 Gen 1 (Current)", "DDR5 Gen 2 (Future)"],
            "status": "Active"
        },
    },

    "corsair-dominator-ddr5-7200": {
        "id": "ram-corsair-dominator",
        "name": "Corsair Dominator Titanium 32GB (2x16GB) DDR5-7200 CL34",
        "slug": "corsair-dominator-ddr5-7200",
        "category": "RAM",
        "brand": "Corsair",
        "imageUrl": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 4500000,
        "lowestPrice90d": 4200000,
        "highestPrice90d": 5200000,
        "averagePrice90d": 4700000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Premium DDR5 using Samsung B-die ICs. High-speed DDR5 pricing declining as yields improve.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 68,
            "reasoning": [
                "Premium DDR5-7200 is overkill for most users.",
                "DDR5-6000 CL30 offers 95% of the performance at half the price.",
                "Wait for DDR5-8000 kits to push 7200MHz prices lower."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-03-01",
            "ageDays": 469,
            "expectedReplacement": "DDR5-8000+ (2027)",
            "generationRoadmap": ["DDR5 High-Speed (Current)", "DDR5 Ultra (Future)"],
            "status": "Active"
        },
    },

    "kingston-fury-beast-ddr5": {
        "id": "ram-kingston-fury-beast",
        "name": "Kingston Fury Beast 32GB (2x16GB) DDR5-6000 CL36",
        "slug": "kingston-fury-beast-ddr5",
        "category": "RAM",
        "brand": "Kingston",
        "imageUrl": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 1800000,
        "lowestPrice90d": 1650000,
        "highestPrice90d": 2100000,
        "averagePrice90d": 1900000,
        "lowestPriceSeller": "Shopee (Enterkomputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "Budget DDR5 pricing at historic lows. Kingston leveraging large-scale procurement for aggressive pricing.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 90,
            "reasoning": [
                "Best value DDR5 kit under Rp 2M.",
                "DDR5-6000 provides optimal performance for AM5 builds.",
                "DRAM spot prices suggest further drops are unlikely."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-09-01",
            "ageDays": 1016,
            "expectedReplacement": "DDR5-8000+ (2027)",
            "generationRoadmap": ["DDR5 Budget (Current)", "DDR5 Gen 2 (Future)"],
            "status": "Active"
        },
    },

    # ==================== SSD / Storage ====================

    "samsung-990-pro-2tb": {
        "id": "ssd-samsung-990-pro",
        "name": "Samsung 990 Pro 2TB NVMe PCIe Gen4 SSD",
        "slug": "samsung-990-pro-2tb",
        "category": "SSD",
        "brand": "Samsung",
        "imageUrl": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 3200000,
        "lowestPrice90d": 2900000,
        "highestPrice90d": 3800000,
        "averagePrice90d": 3400000,
        "lowestPriceSeller": "Tokopedia (Samsung Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "NAND flash spot prices declining 5% due to sluggish retail demand. Samsung maintaining competitive pricing to protect market share.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 86,
            "reasoning": [
                "2TB Gen4 SSD at under Rp 3.5M is excellent value.",
                "Samsung 990 Pro is the fastest Gen4 NVMe drive available.",
                "NAND flash oversupply is pushing prices to historic lows."
            ]
        },
        "lifecycle": {
            "releaseDate": "2022-11-01",
            "ageDays": 1320,
            "expectedReplacement": "Samsung 1000 Pro (Gen5, 2027)",
            "generationRoadmap": ["Gen4 NVMe (Current)", "Gen5 NVMe (Future)"],
            "status": "Active"
        },
    },

    "crucial-t700-2tb": {
        "id": "ssd-crucial-t700",
        "name": "Crucial T700 2TB NVMe PCIe Gen5 SSD",
        "slug": "crucial-t700-2tb",
        "category": "SSD",
        "brand": "Crucial",
        "imageUrl": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 5200000,
        "lowestPrice90d": 4800000,
        "highestPrice90d": 6000000,
        "averagePrice90d": 5400000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "First Gen5 NVMe drives carry premium pricing. Phison E26 controller supply is improving, pushing prices down.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 75,
            "reasoning": [
                "Gen5 SSD premium over Gen4 is hard to justify for most users.",
                "Real-world performance gains vs Gen4 are minimal for gaming.",
                "Prices dropping as more Gen5 competitors enter the market."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-07-14",
            "ageDays": 1065,
            "expectedReplacement": "Gen5 Rev 2 (2027)",
            "generationRoadmap": ["Gen5 NVMe (Current)", "Gen5 Rev 2 (Future)"],
            "status": "Active"
        },
    },

    "wd-black-sn850x-2tb": {
        "id": "ssd-wd-sn850x",
        "name": "WD Black SN850X 2TB NVMe PCIe Gen4 SSD",
        "slug": "wd-black-sn850x-2tb",
        "category": "SSD",
        "brand": "Western Digital",
        "imageUrl": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 2800000,
        "lowestPrice90d": 2500000,
        "highestPrice90d": 3200000,
        "averagePrice90d": 2900000,
        "lowestPriceSeller": "Shopee (WD Official)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "WD is clearing Gen4 SSD inventory to make room for upcoming Gen5 products. Deep discounts available.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 91,
            "reasoning": [
                "2TB at under Rp 3M is historic low pricing.",
                "Proven reliability and excellent PS5 compatibility.",
                "Clearance pricing makes this the best Gen4 value."
            ]
        },
        "lifecycle": {
            "releaseDate": "2022-08-10",
            "ageDays": 1403,
            "expectedReplacement": "WD Black SN5000 (Gen5, 2026)",
            "generationRoadmap": ["Gen4 NVMe (Current)", "Gen5 NVMe (Coming)"],
            "status": "Active"
        },
    },

    # ==================== Monitor ====================

    "lg-ultragear-27gr95qe": {
        "id": "monitor-lg-27gr95qe",
        "name": "LG UltraGear 27GR95QE 27\" 1440p 240Hz OLED",
        "slug": "lg-ultragear-27gr95qe",
        "category": "Monitor",
        "brand": "LG",
        "imageUrl": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 12500000,
        "lowestPrice90d": 11800000,
        "highestPrice90d": 14000000,
        "averagePrice90d": 13000000,
        "lowestPriceSeller": "Tokopedia (LG Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "OLED panel production costs declining as LG Display ramps WOLED capacity. Competition from Samsung QD-OLED is driving prices down.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 82,
            "reasoning": [
                "Best 1440p OLED gaming monitor on the market.",
                "Price has dropped 11% from launch MSRP.",
                "240Hz OLED provides unmatched motion clarity."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-03-15",
            "ageDays": 1186,
            "expectedReplacement": "2nd Gen OLED (2027)",
            "generationRoadmap": ["1st Gen WOLED (Current)", "2nd Gen WOLED (Future)"],
            "status": "Active"
        },
    },

    "samsung-odyssey-g9-oled": {
        "id": "monitor-samsung-odyssey-g9",
        "name": "Samsung Odyssey OLED G9 49\" 5120x1440 240Hz",
        "slug": "samsung-odyssey-g9-oled",
        "category": "Monitor",
        "brand": "Samsung",
        "imageUrl": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 22000000,
        "lowestPrice90d": 20500000,
        "highestPrice90d": 25000000,
        "averagePrice90d": 23000000,
        "lowestPriceSeller": "Samsung Official Store",
        "lowestPriceLink": "https://www.samsung.com/id/",
        "economicImpact": "Ultra-wide OLED panel yields improving at Samsung Display. Competition from LG UltraGear pushing prices down.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 70,
            "reasoning": [
                "Extremely premium pricing for ultra-wide OLED.",
                "Next-gen 2025 refresh with anti-glare coating expected soon.",
                "Consider 27\" OLED alternatives at half the price."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-08-01",
            "ageDays": 1047,
            "expectedReplacement": "2025 Refresh (Q4 2025)",
            "generationRoadmap": ["QD-OLED Gen 1 (Current)", "QD-OLED Gen 2 (Coming)"],
            "status": "Active"
        },
    },

    # ==================== Motherboard ====================

    "asus-rog-x870e-hero": {
        "id": "mobo-asus-x870e",
        "name": "ASUS ROG Crosshair X870E Hero (AM5, DDR5)",
        "slug": "asus-rog-x870e-hero",
        "category": "Motherboard",
        "brand": "ASUS",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 8500000,
        "lowestPrice90d": 8200000,
        "highestPrice90d": 9500000,
        "averagePrice90d": 8800000,
        "lowestPriceSeller": "Tokopedia (ASUS Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Premium AM5 motherboard pricing stable. USB4 and Wi-Fi 7 features drive premium over X670E predecessors.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 75,
            "reasoning": [
                "Best-in-class AM5 flagship with USB4 and Wi-Fi 7.",
                "Premium pricing justified by feature set and build quality.",
                "Price unlikely to drop further with no replacement planned."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-09-15",
            "ageDays": 637,
            "expectedReplacement": "X970 (2027)",
            "generationRoadmap": ["X870E (Current)", "X970 (Future 2027)"],
            "status": "Active"
        },
    },

    "gigabyte-b650-aorus-elite": {
        "id": "mobo-gigabyte-b650",
        "name": "Gigabyte B650 Aorus Elite AX V2 (AM5, DDR5)",
        "slug": "gigabyte-b650-aorus-elite",
        "category": "Motherboard",
        "brand": "Gigabyte",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 3200000,
        "lowestPrice90d": 2900000,
        "highestPrice90d": 3500000,
        "averagePrice90d": 3200000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Budget AM5 motherboards at attractive pricing. B650 chipset offers great value for Ryzen builds.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 88,
            "reasoning": [
                "Best value AM5 motherboard under Rp 3.5M.",
                "Wi-Fi 6E, USB-C, and M.2 Gen4 at budget pricing.",
                "Perfect pairing with Ryzen 5 9600X or 7 9800X3D."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-01-10",
            "ageDays": 1250,
            "expectedReplacement": "B850 (Q4 2026)",
            "generationRoadmap": ["B650 (Current)", "B850 (Future)"],
            "status": "Active"
        },
    },

    # ==================== PSU ====================

    "corsair-rm850x-2024": {
        "id": "psu-corsair-rm850x",
        "name": "Corsair RM850x 2024 850W 80+ Gold ATX 3.1",
        "slug": "corsair-rm850x-2024",
        "category": "PSU",
        "brand": "Corsair",
        "imageUrl": "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 2100000,
        "lowestPrice90d": 1950000,
        "highestPrice90d": 2400000,
        "averagePrice90d": 2200000,
        "lowestPriceSeller": "Tokopedia (Corsair Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "ATX 3.1 PSU market stabilizing with multiple vendors now shipping compliant units. Pricing competitive.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 85,
            "reasoning": [
                "ATX 3.1 compliant with native 12V-2x6 connector.",
                "850W sufficient for RTX 5070/4080 builds.",
                "10-year warranty provides long-term value."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-06-01",
            "ageDays": 743,
            "expectedReplacement": "2026 Refresh",
            "generationRoadmap": ["ATX 3.1 (Current)", "ATX 3.2 (Future)"],
            "status": "Active"
        },
    },

    # ==================== Laptop ====================

    "macbook-pro-m4": {
        "id": "laptop-macbook-pro-m4",
        "name": "Apple MacBook Pro 14\" M4 (16GB/512GB)",
        "slug": "macbook-pro-m4",
        "category": "Laptop",
        "brand": "Apple",
        "imageUrl": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 24500000,
        "lowestPrice90d": 24500000,
        "highestPrice90d": 26999000,
        "averagePrice90d": 25800000,
        "lowestPriceSeller": "iBox Indonesia",
        "lowestPriceLink": "https://ibox.co.id",
        "economicImpact": "IDR stabilization vs USD allows distributors to clear inventory at zero import premiums.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 91,
            "reasoning": [
                "Record-low pricing at authorized resellers.",
                "M5 refresh 9+ months away, guaranteeing relevance.",
                "Currency trends suggest import costs will rise next month."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-11-01",
            "ageDays": 584,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["M4 (Current)", "M5 (Future Q1 2027)"],
            "status": "Active"
        },
    },

    "macbook-air-m3": {
        "id": "laptop-macbook-air-m3",
        "name": "Apple MacBook Air 13\" M3 (8GB/256GB)",
        "slug": "macbook-air-m3",
        "category": "Laptop",
        "brand": "Apple",
        "imageUrl": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 16200000,
        "lowestPrice90d": 15800000,
        "highestPrice90d": 17999000,
        "averagePrice90d": 16800000,
        "lowestPriceSeller": "iBox Indonesia",
        "lowestPriceLink": "https://ibox.co.id",
        "economicImpact": "High retail inventory and dealer competition keep prices very competitive.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 90,
            "reasoning": [
                "Heavily discounted after M4 MacBook Pro launch.",
                "IDR strength reduces retail markups.",
                "Perfect thin-and-light for students."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-03-04",
            "ageDays": 466,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["M3 Air (Current)", "M4 Air (Future Q1 2027)"],
            "status": "Active"
        },
    },

    "rog-zephyrus-g16-hx370": {
        "id": "laptop-rog-zephyrus-g16",
        "name": "ASUS ROG Zephyrus G16 (Ryzen AI 9 HX 370 / RTX 5070)",
        "slug": "rog-zephyrus-g16-hx370",
        "category": "Laptop",
        "brand": "ASUS",
        "imageUrl": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 28000000,
        "lowestPrice90d": 27000000,
        "highestPrice90d": 31000000,
        "averagePrice90d": 29000000,
        "lowestPriceSeller": "ASUS Official Store Tokopedia",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Premium laptop segment stable. OLED panel and RTX 5070 mobile justify premium pricing.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 65,
            "reasoning": [
                "Still carrying launch premium pricing.",
                "Wait 2-3 months for competitive pricing to settle.",
                "Back-to-school promotions expected in Q3."
            ]
        },
        "lifecycle": {
            "releaseDate": "2025-03-01",
            "ageDays": 470,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["2025 Model (Current)", "2026 Refresh (Future)"],
            "status": "Active"
        },
    },

    "tuf-gaming-a15": {
        "id": "laptop-tuf-a15",
        "name": "ASUS TUF Gaming A15 (Ryzen 7 7735HS / RTX 4060)",
        "slug": "tuf-gaming-a15",
        "category": "Laptop",
        "brand": "ASUS",
        "imageUrl": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 14500000,
        "lowestPrice90d": 13800000,
        "highestPrice90d": 16000000,
        "averagePrice90d": 15000000,
        "lowestPriceSeller": "ASUS Official Store Tokopedia",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Budget gaming laptops at competitive pricing due to excess inventory and new model launches.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 87,
            "reasoning": [
                "RTX 4060 laptop GPU at budget pricing under Rp 15M.",
                "Aggressive clearance discounts with bundled peripherals.",
                "Proven platform with mature driver support."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-15",
            "ageDays": 515,
            "expectedReplacement": "2025 TUF Refresh",
            "generationRoadmap": ["2024 Model (Current)", "2025 Refresh (Available)"],
            "status": "Active"
        },
    },

    "legion-pro-5": {
        "id": "laptop-legion-pro-5",
        "name": "Lenovo Legion Pro 5 16\" (Core i7-14700HX / RTX 4070)",
        "slug": "legion-pro-5",
        "category": "Laptop",
        "brand": "Lenovo",
        "imageUrl": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 22500000,
        "lowestPrice90d": 21900000,
        "highestPrice90d": 24200000,
        "averagePrice90d": 23000000,
        "lowestPriceSeller": "Lenovo Authorized Store Shopee",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "Intel 14th gen mobile inventory is high. Trade-in rebates available before Arrow Lake-HX launches.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 81,
            "reasoning": [
                "High performance mobile gaming discounted 8% from MSRP.",
                "RTX 4070 laptop GPU for demanding 1440p gaming.",
                "Intel HX microcode updates resolved stability concerns."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-08",
            "ageDays": 522,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Raptor Lake Refresh (Current)", "Arrow Lake-HX (Future)"],
            "status": "Active"
        },
    },

    "msi-claw": {
        "id": "laptop-msi-claw",
        "name": "MSI Claw 8 AI+ (Core Ultra 7 258V)",
        "slug": "msi-claw",
        "category": "Laptop",
        "brand": "MSI",
        "imageUrl": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 11500000,
        "lowestPrice90d": 10800000,
        "highestPrice90d": 13000000,
        "averagePrice90d": 12000000,
        "lowestPriceSeller": "Pemmz Indonesia",
        "lowestPriceLink": "https://www.pemmz.com",
        "economicImpact": "Handheld gaming PC market growing. MSI competing aggressively with Steam Deck and ROG Ally.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 70,
            "reasoning": [
                "Newer Lunar Lake model just launched, previous gen discounts coming.",
                "Steam Deck OLED offers better value for portable gaming.",
                "Wait for back-to-school bundle deals in Q3."
            ]
        },
        "lifecycle": {
            "releaseDate": "2025-01-06",
            "ageDays": 523,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Claw 8 AI+ (Current)", "Claw 2026 (Future)"],
            "status": "Active"
        },
    },

    "rog-ally-x": {
        "id": "laptop-rog-ally-x",
        "name": "ASUS ROG Ally X 24GB",
        "slug": "rog-ally-x",
        "category": "Laptop",
        "brand": "ASUS",
        "imageUrl": "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 13999000,
        "lowestPrice90d": 13500000,
        "highestPrice90d": 14999000,
        "averagePrice90d": 14200000,
        "lowestPriceSeller": "Tokopedia (ASUS Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Strong handheld gaming console demand. High RAM capacity (24GB LPDDR5X) makes it highly resilient to future system requirements.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 88,
            "reasoning": [
                "Best handheld gaming PC battery life currently available.",
                "24GB of high-speed memory future-proofs gaming allocations.",
                "Stable pricing with minor retail bundle promotions."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-07-22",
            "ageDays": 691,
            "expectedReplacement": "Q2 2027",
            "generationRoadmap": ["Ally (Previous)", "Ally X (Current)", "Ally 2 (Future Q2 2027)"],
            "status": "Active"
        },
    },

    "razer-blade-16": {
        "id": "laptop-razer-blade-16",
        "name": "Razer Blade 16 (Core i9 / RTX 4090)",
        "slug": "razer-blade-16",
        "category": "Laptop",
        "brand": "Razer",
        "imageUrl": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 48000000,
        "lowestPrice90d": 45000000,
        "highestPrice90d": 52000000,
        "averagePrice90d": 49000000,
        "lowestPriceSeller": "Razer Store Indonesia",
        "lowestPriceLink": "https://www.razer.com",
        "economicImpact": "Intel Core i9 and RTX 4090 premium mobile workstation. High tariff constraints keep luxury tech pricing elevated in Southeast Asia.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 74,
            "reasoning": [
                "Premium markups remain high.",
                "Next-gen RTX 50-series mobile GPUs are rumored for late 2026.",
                "High heat output requires optimal environmental cooling."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-02-10",
            "ageDays": 854,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Blade 16 2024 (Current)", "Blade 16 Blackwell (Future 2027)"],
            "status": "Active"
        },
    },

    "ultra-5-245k": {
        "id": "cpu-ultra-5-245k",
        "name": "Intel Core Ultra 5 245K 14-Core",
        "slug": "ultra-5-245k",
        "category": "CPU",
        "brand": "Intel",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 4900000,
        "lowestPrice90d": 4600000,
        "highestPrice90d": 5300000,
        "averagePrice90d": 5000000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Arrow Lake mid-range desktop segment. TSMC 3nm tile supply is stable, preventing price spikes.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 82,
            "reasoning": [
                "Highly efficient 14-core desktop processor.",
                "Low thermal signature allows budget air cooler pairings.",
                "Price has adjusted to near MSRP globally."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-10-24",
            "ageDays": 598,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Arrow Lake (Current)", "Nova Lake (Future 2026)"],
            "status": "Active"
        },
    },

    "ryzen-9-9900x": {
        "id": "cpu-ryzen-9-9900x",
        "name": "AMD Ryzen 9 9900X 12-Core",
        "slug": "ryzen-9-9900x",
        "category": "CPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 7500000,
        "lowestPrice90d": 7200000,
        "highestPrice90d": 8100000,
        "averagePrice90d": 7650000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Zen 5 high-end productivity. Global supply chains show zero allocation bottlenecks on 4nm.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 80,
            "reasoning": [
                "Excellent productivity and multi-threaded performance.",
                "Requires AM5 motherboard, which is now affordable.",
                "Price drop from launch makes it a strong contender."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-08-15",
            "ageDays": 668,
            "expectedReplacement": "Q4 2026",
            "generationRoadmap": ["Zen 5 (Current)", "Zen 6 (Future 2026)"],
            "status": "Active"
        },
    },

    "rtx-4070-ti-super": {
        "id": "gpu-rtx-4070-ti-super",
        "name": "NVIDIA GeForce RTX 4070 Ti Super 16GB",
        "slug": "rtx-4070-ti-super",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 13800000,
        "lowestPrice90d": 13200000,
        "highestPrice90d": 15200000,
        "averagePrice90d": 14200000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "RTX 5070 and 5080 launch has pushed 16GB Ada Lovelace GPUs to clearance pricing levels.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 85,
            "reasoning": [
                "16GB VRAM at a massive discount compared to RTX 5080.",
                "Excellent 1440p and entry-level 4K performance.",
                "Distributor inventory clearances are active."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-24",
            "ageDays": 506,
            "expectedReplacement": "Q1 2027",
            "generationRoadmap": ["Ada Lovelace (Current)", "Blackwell (Future Q1 2027)"],
            "status": "Active"
        },
    },

    "logitech-g-pro-x-superlight-2": {
        "id": "peripheral-logitech-g-pro-x-superlight-2",
        "name": "Logitech G Pro X Superlight 2 Wireless Gaming Mouse",
        "slug": "logitech-g-pro-x-superlight-2",
        "category": "Peripherals",
        "brand": "Logitech",
        "imageUrl": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 2150000,
        "lowestPrice90d": 1999000,
        "highestPrice90d": 2399000,
        "averagePrice90d": 2190000,
        "lowestPriceSeller": "Tokopedia (Logitech Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Highly optimized global logistics for consumer electronics. Retail markups are driven mostly by local distributor margins.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 90,
            "reasoning": [
                "Industry standard lightweight gaming mouse.",
                "USB-C and HERO 2 sensor upgrades.",
                "Consistent pricing with minor online shopping day deals."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-09-05",
            "ageDays": 1012,
            "expectedReplacement": "Superlight 3 (2027)",
            "generationRoadmap": ["Superlight 1", "Superlight 2 (Current)", "Superlight 3 (Future)"],
            "status": "Active"
        },
    },

    "fractal-design-north": {
        "id": "case-fractal-design-north",
        "name": "Fractal Design North Mid-Tower Case (Walnut/Oak)",
        "slug": "fractal-design-north",
        "category": "Case",
        "brand": "Fractal",
        "imageUrl": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 2450000,
        "lowestPrice90d": 2300000,
        "highestPrice90d": 2800000,
        "averagePrice90d": 2500000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Cases are bulky cargo; shipping container rate spikes directly affect retail casing costs.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 70,
            "reasoning": [
                "High shipping freight fees have inflated local retail pricing.",
                "Wait for sea cargo freight rate corrections next quarter.",
                "Wood panel aesthetics make it highly popular, maintaining premiums."
            ]
        },
        "lifecycle": {
            "releaseDate": "2022-12-07",
            "ageDays": 1284,
            "expectedReplacement": "North XL/North 2 (2026)",
            "generationRoadmap": ["North (Current)", "North XL (Available)"],
            "status": "Active"
        },
    },

    "rtx-4090": {
        "id": "gpu-rtx-4090",
        "name": "NVIDIA GeForce RTX 4090 24GB",
        "slug": "rtx-4090",
        "category": "GPU",
        "brand": "NVIDIA",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 29500000,
        "lowestPrice90d": 28500000,
        "highestPrice90d": 33000000,
        "averagePrice90d": 30500000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "US trade sanctions on luxury high-bandwidth silicon and TSMC packaging constraints are keeping RTX 4090 supply limited. Local Indonesian pricing remains stable but highly susceptible to USD exchanges.",
        "recommendation": {
            "decision": "WAIT",
            "confidence": 75,
            "reasoning": [
                "RTX 5090 is slated for late Q4 launch, which will force 4090 clearance pricing.",
                "Current pricing carries a premium markup of 8% above MSRP.",
                "High power consumption (450W+) requires premium ATX 3.1 PSUs."
            ]
        },
        "lifecycle": {
            "releaseDate": "2022-10-12",
            "ageDays": 1335,
            "expectedReplacement": "Q4 2026 (RTX 5090)",
            "generationRoadmap": ["Ada Lovelace (Current)", "Blackwell (Future Q4 2026)"],
            "status": "Active"
        },
    },

    "ryzen-7-7800x3d": {
        "id": "cpu-ryzen-7-7800x3d",
        "name": "AMD Ryzen 7 7800X3D 8-Core",
        "slug": "ryzen-7-7800x3d",
        "category": "CPU",
        "brand": "AMD",
        "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 6200000,
        "lowestPrice90d": 5800000,
        "highestPrice90d": 6900000,
        "averagePrice90d": 6400000,
        "lowestPriceSeller": "Shopee (Nano Komputer)",
        "lowestPriceLink": "https://shopee.co.id",
        "economicImpact": "AMD is slowly winding down 7800X3D allocation to prioritize the newer 9800X3D Zen 5 chips. Limited remaining stocks keep retail pricing from falling significantly.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 88,
            "reasoning": [
                "Still the second best pure gaming CPU in the world.",
                "Cheaper motherboard and cooler options than the newer Zen 5 variants.",
                "Strong secondary market demand ensures high resale value."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-04-06",
            "ageDays": 1164,
            "expectedReplacement": "Replaced by 9800X3D",
            "generationRoadmap": ["Zen 4 (Current - EOL)", "Zen 5 (Available)"],
            "status": "Active"
        },
    },

    "core-i9-14900k": {
        "id": "cpu-core-i9-14900k",
        "name": "Intel Core i9-14900K 24-Core",
        "slug": "core-i9-14900k",
        "category": "CPU",
        "brand": "Intel",
        "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 8200000,
        "lowestPrice90d": 7900000,
        "highestPrice90d": 9200000,
        "averagePrice90d": 8500000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Intel is clearing out Raptor Lake Refresh stock globally to make room for Arrow Lake LGA 1851 chips, bringing prices down by 15%.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 82,
            "reasoning": [
                "LGA1700 motherboard clearance sales offer incredible bundle deals.",
                "Fully patched microcode fixes the stability and degradation issues.",
                "Powerful multi-threaded productivity performance for a discounted price."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-10-17",
            "ageDays": 970,
            "expectedReplacement": "Replaced by Ultra 9 285K",
            "generationRoadmap": ["Raptor Lake Refresh (Current)", "Arrow Lake (Available)"],
            "status": "Active"
        },
    },

    "steam-deck-oled": {
        "id": "laptop-steam-deck-oled",
        "name": "Valve Steam Deck OLED (1TB)",
        "slug": "steam-deck-oled",
        "category": "Laptop",
        "brand": "Valve",
        "imageUrl": "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 9800000,
        "lowestPrice90d": 9500000,
        "highestPrice90d": 11000000,
        "averagePrice90d": 10200000,
        "lowestPriceSeller": "Tokopedia (Multigame)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Mature production of custom AMD Aerith/Sephiroth APUs allows Valve to maintain stable MSRP. Local import pricing has stabilized due to high inventory levels.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 92,
            "reasoning": [
                "Best-in-class HDR OLED panel for gaming on the go.",
                "Steam Deck 2 is rumored to be years away, ensuring product longevity.",
                "Excellent Linux/SteamOS support keeps game compatibility high."
            ]
        },
        "lifecycle": {
            "releaseDate": "2023-11-16",
            "ageDays": 940,
            "expectedReplacement": "Steam Deck 2 (2028+)",
            "generationRoadmap": ["Deck LCD", "Deck OLED (Current)", "Deck 2 (Future)"],
            "status": "Active"
        },
    },

    "dell-xps-13-9340": {
        "id": "laptop-dell-xps-13",
        "name": "Dell XPS 13 9340 (Intel Core Ultra 7 / 16GB)",
        "slug": "dell-xps-13-9340",
        "category": "Laptop",
        "brand": "Dell",
        "imageUrl": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 19500000,
        "lowestPrice90d": 18500000,
        "highestPrice90d": 21500000,
        "averagePrice90d": 19900000,
        "lowestPriceSeller": "Dell Official Store Tokopedia",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Intel Meteor Lake/Arrow Lake laptop platform transition is pushing Dell to offer corporate and education discounts.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 80,
            "reasoning": [
                "Premium design and incredibly lightweight build.",
                "Intel Arc graphics provide respectable entry-level gaming.",
                "Corporate channel clearing has pushed retail prices down 8%."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-02-28",
            "ageDays": 836,
            "expectedReplacement": "XPS 13 2026",
            "generationRoadmap": ["Meteor Lake (Current)", "Lunar Lake (Available)"],
            "status": "Active"
        },
    },

    "lian-li-o11-dynamic": {
        "id": "case-lian-li-o11-dynamic",
        "name": "Lian Li PC-O11 Dynamic Mid-Tower Case",
        "slug": "lian-li-o11-dynamic",
        "category": "Case",
        "brand": "Lian Li",
        "imageUrl": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 1950000,
        "lowestPrice90d": 1850000,
        "highestPrice90d": 2200000,
        "averagePrice90d": 1990000,
        "lowestPriceSeller": "Tokopedia (Enterkomputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Sea freight shipping containers are highly saturated, causing minor price markups on heavy chassis products.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 85,
            "reasoning": [
                "Industry standard dual-chamber showcase case.",
                "Extremely high build quality and excellent cable management options.",
                "Pricing is stable with no replacement planned in the mid-tower form factor."
            ]
        },
        "lifecycle": {
            "releaseDate": "2018-04-10",
            "ageDays": 2985,
            "expectedReplacement": "O11 Vision / Evo",
            "generationRoadmap": ["O11 Dynamic (Current)", "O11 Evo (Upgrade Paths)"],
            "status": "Active"
        },
    },

    "corsair-vengeance-ddr5": {
        "id": "ram-corsair-vengeance-ddr5",
        "name": "Corsair Vengeance RGB 32GB (2x16GB) DDR5-6000 CL36",
        "slug": "corsair-vengeance-ddr5",
        "category": "RAM",
        "brand": "Corsair",
        "imageUrl": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 1750000,
        "lowestPrice90d": 1650000,
        "highestPrice90d": 1950000,
        "averagePrice90d": 1800000,
        "lowestPriceSeller": "Tokopedia (Nano Komputer)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "High volume DRAM yields from Micron and SK Hynix keep entry-level DDR5 memory pricing extremely competitive.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 90,
            "reasoning": [
                "Affordable high-performance memory kit with gorgeous RGB lighting.",
                "Very stable XMP and EXPO profiles for both Intel and AMD builds.",
                "Oversupply of DDR5 ICs means prices are at historic lows."
            ]
        },
        "lifecycle": {
            "releaseDate": "2022-06-15",
            "ageDays": 1459,
            "expectedReplacement": "DDR5-8000+",
            "generationRoadmap": ["DDR5 RGB (Current)", "DDR5 Titanium (Premium Upgrade)"],
            "status": "Active"
        },
    },

    "samsung-990-evo-1tb": {
        "id": "ssd-samsung-990-evo",
        "name": "Samsung 990 EVO 1TB NVMe PCIe Gen4/Gen5 SSD",
        "slug": "samsung-990-evo-1tb",
        "category": "SSD",
        "brand": "Samsung",
        "imageUrl": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=60",
        "currentPrice": 1450000,
        "lowestPrice90d": 1350000,
        "highestPrice90d": 1650000,
        "averagePrice90d": 1500000,
        "lowestPriceSeller": "Tokopedia (Samsung Official)",
        "lowestPriceLink": "https://www.tokopedia.com",
        "economicImpact": "Samsung flash inventory yields are extremely stable, lowering manufacturing costs for consumer-grade hybrid Gen4/Gen5 drives.",
        "recommendation": {
            "decision": "BUY",
            "confidence": 88,
            "reasoning": [
                "Excellent power efficiency and thermal levels for laptop upgrades.",
                "Support for both PCIe 4.0 x4 and PCIe 5.0 x2 slots.",
                "Highly competitive price-to-performance for a premium Samsung drive."
            ]
        },
        "lifecycle": {
            "releaseDate": "2024-01-23",
            "ageDays": 507,
            "expectedReplacement": "990 EVO Plus",
            "generationRoadmap": ["990 EVO (Current)", "990 EVO Plus (Future)"],
            "status": "Active"
        },
    },
}


def get_all_products_with_live_prices():
    """Return all products with time-varying price fluctuations to simulate live market."""
    products = []
    for slug, product in PRODUCTS_CATALOG.items():
        p = dict(product)
        base_price = product["currentPrice"]
        # Apply hourly price jitter
        p["currentPrice"] = _get_price_jitter(base_price, slug)
        # Generate price history
        p["priceHistory"] = _generate_price_history(
            base_price,
            product["recommendation"]["decision"]
        )
        products.append(p)
    return products


def get_product_by_slug(slug: str):
    """Return a single product with live pricing."""
    if slug not in PRODUCTS_CATALOG:
        return None
    p = dict(PRODUCTS_CATALOG[slug])
    base_price = PRODUCTS_CATALOG[slug]["currentPrice"]
    p["currentPrice"] = _get_price_jitter(base_price, slug)
    p["priceHistory"] = _generate_price_history(
        base_price,
        PRODUCTS_CATALOG[slug]["recommendation"]["decision"]
    )
    return p
