export interface PriceHistory {
  date: string;
  price: number;
  isForecast?: boolean;
}

export interface Recommendation {
  decision: "BUY" | "WAIT" | "AVOID";
  confidence: number;
  reasoning: string[];
}

export interface NewsIntel {
  id: string;
  title: string;
  source: string;
  url: string;
  published_at: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  sentimentScore: number; // -1 to 1
  impact: "High" | "Medium" | "Low";
  affectedProducts: string[];
}

export interface CommunityIntel {
  id: string;
  title: string;
  platform: "Reddit" | "Discord" | "Forum";
  upvotes: number;
  comments: number;
  sentiment: number; // -1 to 1
  hypeScore: number; // 0 to 100
  supplyConcernScore: number; // 0 to 100
  posted_at: string;
}

export interface ProductLifecycle {
  releaseDate: string;
  ageDays: number;
  expectedReplacement: string;
  generationRoadmap: string[];
  status: "Active" | "Discontinued" | "Rumored";
}

export interface MarketIntel {
  semiconductorTrend: string;
  memoryTrend: string;
  supplyChainRisk: string;
  currencyImpact: string;
  inflationImpact: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  imageUrl: string;
  currentPrice: number;
  lowestPrice90d: number;
  highestPrice90d: number;
  averagePrice90d: number;
  priceHistory: PriceHistory[];
  recommendation: Recommendation;
  lifecycle: ProductLifecycle;
  lowestPriceLink?: string;
  lowestPriceSeller?: string;
  economicImpact?: string;
  launchTimeline?: string;
}

// Helper to generate consistent price histories based on price and decision
const getPriceHistory = (base: number, decision: "BUY" | "WAIT" | "AVOID") => {
  if (decision === "BUY") {
    return [
      { date: "Mar 08", price: Math.round(base * 1.15) },
      { date: "Mar 22", price: Math.round(base * 1.12) },
      { date: "Apr 05", price: Math.round(base * 1.08) },
      { date: "Apr 19", price: Math.round(base * 1.05) },
      { date: "May 03", price: Math.round(base * 1.02) },
      { date: "May 17", price: Math.round(base * 1.01) },
      { date: "May 31", price: Math.round(base * 1.00) },
      { date: "Jun 08", price: base },
      { date: "Jun 15 (Forecast)", price: Math.round(base * 0.98), isForecast: true },
      { date: "Jul 08 (Forecast)", price: Math.round(base * 0.96), isForecast: true },
      { date: "Sep 08 (Forecast)", price: Math.round(base * 0.95), isForecast: true }
    ];
  } else if (decision === "WAIT") {
    return [
      { date: "Mar 08", price: Math.round(base * 0.94) },
      { date: "Mar 22", price: Math.round(base * 0.95) },
      { date: "Apr 05", price: Math.round(base * 0.96) },
      { date: "Apr 19", price: Math.round(base * 0.97) },
      { date: "May 03", price: Math.round(base * 0.98) },
      { date: "May 17", price: Math.round(base * 0.99) },
      { date: "May 31", price: Math.round(base * 1.00) },
      { date: "Jun 08", price: base },
      { date: "Jun 15 (Forecast)", price: Math.round(base * 0.99), isForecast: true },
      { date: "Jul 08 (Forecast)", price: Math.round(base * 0.96), isForecast: true },
      { date: "Sep 08 (Forecast)", price: Math.round(base * 0.92), isForecast: true }
    ];
  } else {
    // AVOID / RUMORED
    return [
      { date: "Mar 08", price: Math.round(base * 1.10) },
      { date: "Mar 22", price: Math.round(base * 1.08) },
      { date: "Apr 05", price: Math.round(base * 1.06) },
      { date: "Apr 19", price: Math.round(base * 1.04) },
      { date: "May 03", price: Math.round(base * 1.03) },
      { date: "May 17", price: Math.round(base * 1.02) },
      { date: "May 31", price: Math.round(base * 1.00) },
      { date: "Jun 08", price: base },
      { date: "Jun 15 (Forecast)", price: Math.round(base * 1.06), isForecast: true },
      { date: "Jul 08 (Forecast)", price: Math.round(base * 1.18), isForecast: true },
      { date: "Sep 08 (Forecast)", price: Math.round(base * 1.14), isForecast: true }
    ];
  }
};

export const mockProducts: Product[] = [
  {
    id: "gpu-rtx-5070",
    name: "NVIDIA GeForce RTX 5070 12GB",
    slug: "rtx-5070",
    category: "GPU",
    brand: "NVIDIA",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
    currentPrice: 9800000,
    lowestPrice90d: 9400000,
    highestPrice90d: 11200000,
    averagePrice90d: 10200000,
    lowestPriceSeller: "Tokopedia (Enterkomputer)",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "US tariffs on Chinese electronics and TSMC's 15% increase in Blackwell package assembly costs are expected to raise MSRP by early Q3. Current inventory is stable, making now an ideal buying window before import costs spike.",
    recommendation: {
      decision: "BUY",
      confidence: 84,
      reasoning: [
        "Current price is within 4% of the 90-day historic low.",
        "Supply channels show strong inventory reserves for next 30 days.",
        "Memory market forecasts predict GDDR7 wafer pricing increases in late Q3.",
        "Community feedback indicates exceptionally positive price-to-performance ratio."
      ]
    },
    lifecycle: {
      releaseDate: "2025-02-15",
      ageDays: 478,
      expectedReplacement: "Q1 2027",
      generationRoadmap: ["Blackwell (Current)", "Rubin (Future Q1 2027)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(9800000, "BUY")
  },
  {
    id: "cpu-ryzen-7-9800x3d",
    name: "AMD Ryzen 7 9800X3D 8-Core",
    slug: "ryzen-7-9800x3d",
    category: "CPU",
    brand: "AMD",
    imageUrl: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
    currentPrice: 8400000,
    lowestPrice90d: 7900000,
    highestPrice90d: 8400000,
    averagePrice90d: 8100000,
    lowestPriceSeller: "Shopee (Cokro Komputer)",
    lowestPriceLink: "https://shopee.co.id",
    economicImpact: "High domestic consumer demand in Southeast Asia coupled with TSMC N4 node wafer shortages has caused artificial price inflation. Intel's upcoming Arrow Lake chip deliveries in 6 weeks will force AMD to introduce price rebates.",
    recommendation: {
      decision: "WAIT",
      confidence: 68,
      reasoning: [
        "Currently selling at its 90-day historic high due to intense gamer demand.",
        "Intel Arrow Lake core upgrades are dropping in 6 weeks, which will pressure AMD to discount.",
        "Logistics rates from TSMC Taiwan fabs have normalized, signaling supply recovery shortly."
      ]
    },
    lifecycle: {
      releaseDate: "2024-11-07",
      ageDays: 578,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Zen 5 (Current)", "Zen 6 (Future Q4 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(8400000, "WAIT")
  },
  {
    id: "laptop-macbook-pro-m4",
    name: "Apple MacBook Pro 14\" M4 (16GB/512GB)",
    slug: "macbook-pro-m4",
    category: "Laptop",
    brand: "Apple",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
    currentPrice: 24500000,
    lowestPrice90d: 24500000,
    highestPrice90d: 26999000,
    averagePrice90d: 25800000,
    lowestPriceSeller: "iBox Indonesia",
    lowestPriceLink: "https://ibox.co.id",
    economicImpact: "Local exchange rate stabilization (strengthening IDR vs USD) has allowed official distributors to clear inventory at zero import premiums. Wait periods for factory delivery from China are down to 3 days due to shipping corridor recovery.",
    recommendation: {
      decision: "BUY",
      confidence: 91,
      reasoning: [
        "Major authorized reseller promos are offering a record-low price of Rp 24.5M.",
        "M5 refresh is still at least 9 months away, guaranteeing long-term product relevance.",
        "Inflation and currency exchange rate trends suggest importing costs will rise next month."
      ]
    },
    lifecycle: {
      releaseDate: "2024-11-01",
      ageDays: 584,
      expectedReplacement: "Q1 2027",
      generationRoadmap: ["M4 Generation (Current)", "M5 Generation (Future Q1 2027)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(24500000, "BUY")
  },
  {
    id: "gpu-rtx-5090",
    name: "NVIDIA GeForce RTX 5090 32GB",
    slug: "rtx-5090",
    category: "GPU",
    brand: "NVIDIA",
    imageUrl: "https://images.unsplash.com/photo-1618761767630-0114b50a00b5?w=600&auto=format&fit=crop&q=60",
    currentPrice: 32000000,
    lowestPrice90d: 31000000,
    highestPrice90d: 35000000,
    averagePrice90d: 33000000,
    lowestPriceSeller: "NVIDIA Founders Store (Rumored MSRP)",
    lowestPriceLink: "https://www.nvidia.com",
    economicImpact: "Global AI datacenter demand has squeezed TSMC's 3nm wafer allocations. NVIDIA is prioritizing H200 AI GPUs, which is rumored to keep consumer RTX 5090 launch supplies extremely limited, driving up initial scalper markups by 20-30%.",
    launchTimeline: "Expected launch in late Q4 2026. Leaks suggest a massive 600W TDP, 32GB GDDR7 memory, and 21,760 CUDA cores. Official pricing is rumored at $1,999 USD. Launch supply will be restricted globally.",
    recommendation: {
      decision: "AVOID",
      confidence: 95,
      reasoning: [
        "Unreleased flagship model. Launch pricing is predicted to carry massive reseller premiums.",
        "Expected high power draw (600W) requires costly PCIe 5.0 ATX 3.1 power supply upgrades.",
        "Datacenter HBM memory allocation shortages will restrict initial retail supplies."
      ]
    },
    lifecycle: {
      releaseDate: "Q4 2026 (Upcoming)",
      ageDays: 0,
      expectedReplacement: "Q4 2028",
      generationRoadmap: ["Blackwell Ultra (Future Q4 2026)", "Vera Rubin (Future 2028)"],
      status: "Rumored"
    },
    priceHistory: getPriceHistory(32000000, "AVOID")
  },
  {
    id: "cpu-ultra-9-285k",
    name: "Intel Core Ultra 9 285K 24-Core",
    slug: "ultra-9-285k",
    category: "CPU",
    brand: "Intel",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
    currentPrice: 9500000,
    lowestPrice90d: 9100000,
    highestPrice90d: 10200000,
    averagePrice90d: 9600000,
    lowestPriceSeller: "Tokopedia (Nano Komputer)",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "TSMC N3B wafer yields for Intel's compute tile have reached 80%, lowering production costs. Stable logistics rates and high inventories in local channels make current pricing close to global MSRP.",
    recommendation: {
      decision: "BUY",
      confidence: 79,
      reasoning: [
        "TSMC production yields have stabilized Arrow Lake CPU tile costs.",
        "Local retailer inventories are high, causing standard retail pricing to drop near MSRP.",
        "Thermal performance improvements lower the requirement for expensive liquid coolers."
      ]
    },
    lifecycle: {
      releaseDate: "2024-10-24",
      ageDays: 598,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Arrow Lake (Current)", "Nova Lake (Future Q4 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(9500000, "BUY")
  },
  {
    id: "laptop-macbook-pro-m4-max",
    name: "Apple MacBook Pro 16\" M4 Max (36GB/1TB)",
    slug: "macbook-pro-m4-max",
    category: "Laptop",
    brand: "Apple",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
    currentPrice: 49999000,
    lowestPrice90d: 49999000,
    highestPrice90d: 54999000,
    averagePrice90d: 52500000,
    lowestPriceSeller: "Digimap Indonesia",
    lowestPriceLink: "https://digimap.co.id",
    economicImpact: "Local currency stabilization and premium channel credit card cashbacks make this an optimal entry window. High assembly yields at Apple's Vietnamese manufacturing hubs have buffered regional shipping delays.",
    recommendation: {
      decision: "BUY",
      confidence: 88,
      reasoning: [
        "Reseller competition in Indonesia has driven retail pricing to historic low levels.",
        "M4 Max yields remain stable, and next-gen silicon isn't expected for another year.",
        "Import tariffs on luxury electronics are forecasted to increase by 5% next quarter."
      ]
    },
    lifecycle: {
      releaseDate: "2024-11-01",
      ageDays: 584,
      expectedReplacement: "Q1 2027",
      generationRoadmap: ["M4 Max (Current)", "M5 Max (Future Q1 2027)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(49999000, "BUY")
  },
  {
    id: "laptop-ryzen-ai-9",
    name: "ASUS ROG Zephyrus G16 (Ryzen AI 9 HX 370)",
    slug: "rog-zephyrus-g16-hx370",
    category: "Laptop",
    brand: "ASUS",
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=60",
    currentPrice: 21500000,
    lowestPrice90d: 20900000,
    highestPrice90d: 22800000,
    averagePrice90d: 21800000,
    lowestPriceSeller: "Asus Official Store Tokopedia",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "TSMC N4P node costs remain low, helping ASUS maintain steady MSRP. Moderate local currency inflation (2.5%) is offset by official back-to-school promotional campaigns in Q2.",
    recommendation: {
      decision: "BUY",
      confidence: 82,
      reasoning: [
        "Price has stabilized after initial launch premium inflation subsided.",
        "Ryzen AI 9 is the leading Copilot+ APU in battery efficiency and gaming graphics.",
        "School seasonal promotions are bundling expensive peripherals at no extra cost."
      ]
    },
    lifecycle: {
      releaseDate: "2024-07-28",
      ageDays: 686,
      expectedReplacement: "Q3 2026",
      generationRoadmap: ["Strix Point (Current)", "Kraken Point (Future Q3 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(21500000, "BUY")
  },
  {
    id: "laptop-lunar-lake-ultra-7",
    name: "Lenovo Yoga Slim 7i Aura (Core Ultra 7 258V)",
    slug: "yoga-slim-7i-lunar-lake",
    category: "Laptop",
    brand: "Lenovo",
    imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60",
    currentPrice: 17999000,
    lowestPrice90d: 17500000,
    highestPrice90d: 18999000,
    averagePrice90d: 18200000,
    lowestPriceSeller: "Lenovo Authorized Store Shopee",
    lowestPriceLink: "https://shopee.co.id",
    economicImpact: "Intel's decision to integrate custom package memory (MoP) increases wafer complexity, keeping Lunar Lake yields moderately tight. Distribution logistics in Southeast Asia are fully optimized, buffering pricing from spikes.",
    recommendation: {
      decision: "BUY",
      confidence: 86,
      reasoning: [
        "Aura edition offers exceptional battery efficiency and local software support.",
        "Reseller discounts have lowered retail pricing to within 3% of factory cost.",
        "Global logistics stabilization has eliminated air freight surcharges."
      ]
    },
    lifecycle: {
      releaseDate: "2024-09-24",
      ageDays: 628,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Lunar Lake (Current)", "Panther Lake (Future Q4 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(17999000, "BUY")
  },
  {
    id: "laptop-snapdragon-x-elite",
    name: "Dell XPS 13 (Snapdragon X Elite X1E-84-100)",
    slug: "dell-xps-13-x-elite",
    category: "Laptop",
    brand: "Dell",
    imageUrl: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600&auto=format&fit=crop&q=60",
    currentPrice: 18500000,
    lowestPrice90d: 18000000,
    highestPrice90d: 19999000,
    averagePrice90d: 18900000,
    lowestPriceSeller: "Pemmz Indonesia",
    lowestPriceLink: "https://www.pemmz.com",
    economicImpact: "Qualcomm's TSMC 4nm wafer costs are stable, but low developer app compatibility in regional businesses restricts general retail demand, driving official sellers to offer aggressive package discounts.",
    recommendation: {
      decision: "WAIT",
      confidence: 72,
      reasoning: [
        "Next-generation Snapdragon X2 chips are rumored for announcement next quarter.",
        "Prism emulation refinements are ongoing, but native Windows ARM app support is still growing.",
        "Resellers are clearing inventory ahead of the second-generation laptop refresh."
      ]
    },
    lifecycle: {
      releaseDate: "2024-06-18",
      ageDays: 726,
      expectedReplacement: "Q3 2026",
      generationRoadmap: ["Oryon v1 (Current)", "Oryon v2 (Future Q3 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(18500000, "WAIT")
  },
  {
    id: "gpu-rx-8800xt",
    name: "AMD Radeon RX 8800 XT 16GB",
    slug: "rx-8800xt",
    category: "GPU",
    brand: "AMD",
    imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
    currentPrice: 8500000,
    lowestPrice90d: 8200000,
    highestPrice90d: 9000000,
    averagePrice90d: 8600000,
    lowestPriceSeller: "AMD Official Store Leaks",
    lowestPriceLink: "https://www.amd.com",
    economicImpact: "AMD's RDNA4 pricing strategy aims to capture market share from NVIDIA's RTX 4070/5070 by using cost-effective monolithic TSMC N4P dies. Global supply chain congestion is low, suggesting MSRP will hold flat at launch.",
    launchTimeline: "Expected launch in July 2026. Leaks indicate a competitive $499-$549 USD price target, ray tracing hardware upgrades matching RTX 4070 Ti, and 16GB GDDR6 memory. Launch yields are high.",
    recommendation: {
      decision: "WAIT",
      confidence: 90,
      reasoning: [
        "Unreleased mid-range king. Waiting 4 weeks will offer matching raytracing at much lower cost.",
        "Expected high launch stock will prevent severe retail markup and scalper hoarding.",
        "Competitive pressures will trigger price cuts in current NVIDIA 40-series cards."
      ]
    },
    lifecycle: {
      releaseDate: "July 2026 (Upcoming)",
      ageDays: 0,
      expectedReplacement: "Q3 2028",
      generationRoadmap: ["RDNA 3 (Current)", "RDNA 4 (Next Month - Rumored)"],
      status: "Rumored"
    },
    priceHistory: getPriceHistory(8500000, "WAIT")
  },
  {
    id: "gpu-rtx-4060",
    name: "NVIDIA GeForce RTX 4060 8GB",
    slug: "rtx-4060",
    category: "GPU",
    brand: "NVIDIA",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
    currentPrice: 4800000,
    lowestPrice90d: 4600000,
    highestPrice90d: 5200000,
    averagePrice90d: 4900000,
    lowestPriceSeller: "Tokopedia (Coc Komputer)",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "TSMC 5nm production is highly mature with zero supply constraints. Resellers are discounting current stock to prepare shelves for upcoming entry-level RTX 50-series chips in Q4.",
    recommendation: {
      decision: "BUY",
      confidence: 85,
      reasoning: [
        "Highly mature supply chain and excessive retail stock have driven prices below launch MSRP.",
        "Blackwell entry-level replacements are not expected for another 6 months.",
        "Excellent price-to-performance ratio for 1080p gaming and budget creators."
      ]
    },
    lifecycle: {
      releaseDate: "2023-06-29",
      ageDays: 1080,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Ada Lovelace (Current)", "Blackwell (Future Q4 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(4800000, "BUY")
  },
  {
    id: "gpu-rx-7900xtx",
    name: "AMD Radeon RX 7900 XTX 24GB",
    slug: "rx-7900xtx",
    category: "GPU",
    brand: "AMD",
    imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
    currentPrice: 15400000,
    lowestPrice90d: 14900000,
    highestPrice90d: 16200000,
    averagePrice90d: 15600000,
    lowestPriceSeller: "EnterKomputer",
    lowestPriceLink: "https://www.enterkomputer.com",
    economicImpact: "Official channel production has ended (EOL status). Stock clearance is underway, but pricing is kept high by resellers trying to maintain margins before the next-generation launch next month.",
    recommendation: {
      decision: "AVOID",
      confidence: 89,
      reasoning: [
        "AMD RDNA4 GPUs (RX 8000 series) are officially launching next month.",
        "Leaked benchmarks suggest RDNA4 mid-tier offers matching raytracing performance at 40% lower cost.",
        "Current price is artificially high due to low manufacturing yields and stock clearance drag."
      ]
    },
    lifecycle: {
      releaseDate: "2022-12-13",
      ageDays: 1273,
      expectedReplacement: "July 2026 (1 month)",
      generationRoadmap: ["RDNA 3 (Current)", "RDNA 4 (Next Month - Rumored)"],
      status: "Discontinued"
    },
    priceHistory: getPriceHistory(15400000, "AVOID")
  },
  {
    id: "gpu-rtx-5080",
    name: "NVIDIA GeForce RTX 5080 16GB",
    slug: "rtx-5080",
    category: "GPU",
    brand: "NVIDIA",
    imageUrl: "https://images.unsplash.com/photo-1618761767630-0114b50a00b5?w=600&auto=format&fit=crop&q=60",
    currentPrice: 24000000,
    lowestPrice90d: 23000000,
    highestPrice90d: 26000000,
    averagePrice90d: 24500000,
    lowestPriceSeller: "NVIDIA Founders Store (Rumored MSRP)",
    lowestPriceLink: "https://www.nvidia.com",
    economicImpact: "Rumored GDDR7 pricing spike by 15% and TSMC 3nm wafer allocations might increase initial MSRP for the RTX 5080, causing reseller scalping in secondary markets.",
    launchTimeline: "Expected launch in late Q4 2026. Leaks suggest 16GB GDDR7, 400W TDP, and MSRP of $1,199 USD. High performance gain over 4080 Super.",
    recommendation: {
      decision: "AVOID",
      confidence: 88,
      reasoning: [
        "Unreleased high-end model; retail availability will be extremely low initially.",
        "High TDP requires updated ATX 3.1 PSU configuration.",
        "TSMC 3nm fab capacity is heavily constrained by enterprise AI orders."
      ]
    },
    lifecycle: {
      releaseDate: "Q4 2026 (Upcoming)",
      ageDays: 0,
      expectedReplacement: "Q4 2028",
      generationRoadmap: ["Blackwell (Future Q4 2026)", "Rubin (Future 2028)"],
      status: "Rumored"
    },
    priceHistory: getPriceHistory(24000000, "AVOID")
  },
  {
    id: "cpu-ryzen-5-9600x",
    name: "AMD Ryzen 5 9600X 6-Core",
    slug: "ryzen-5-9600x",
    category: "CPU",
    brand: "AMD",
    imageUrl: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
    currentPrice: 4300000,
    lowestPrice90d: 4100000,
    highestPrice90d: 4600000,
    averagePrice90d: 4400000,
    lowestPriceSeller: "Tokopedia (Enterkomputer)",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "TSMC N4 node yields are extremely high, ensuring stable manufacturing costs. High retail stock in Indonesian markets has prevented scalping, keeping price close to MSRP.",
    recommendation: {
      decision: "BUY",
      confidence: 85,
      reasoning: [
        "Price has dropped 7% from launch high.",
        "Excellent mid-range option with highly stable AM5 platform longevity.",
        "Stable IDR/USD exchange rate keeps import markups low."
      ]
    },
    lifecycle: {
      releaseDate: "2024-08-08",
      ageDays: 675,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Zen 5 (Current)", "Zen 6 (Future Q4 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(4300000, "BUY")
  },
  {
    id: "cpu-ultra-7-265k",
    name: "Intel Core Ultra 7 265K 20-Core",
    slug: "ultra-7-265k",
    category: "CPU",
    brand: "Intel",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
    currentPrice: 6900000,
    lowestPrice90d: 6700000,
    highestPrice90d: 7400000,
    averagePrice90d: 7100000,
    lowestPriceSeller: "Shopee (Nano Komputer)",
    lowestPriceLink: "https://shopee.co.id",
    economicImpact: "Intel's outsourcing of compute tile production to TSMC N3B has maintained stable global supply, though local distribution fees keep retail prices slightly above US MSRP.",
    recommendation: {
      decision: "BUY",
      confidence: 80,
      reasoning: [
        "Great balance of gaming and productivity without thermal issues.",
        "Arrow Lake supply is stable in local channels.",
        "Prices have cooled down from initial launch premiums."
      ]
    },
    lifecycle: {
      releaseDate: "2024-10-24",
      ageDays: 598,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Arrow Lake (Current)", "Nova Lake (Future 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(6900000, "BUY")
  },
  {
    id: "gpu-rtx-4070-super",
    name: "NVIDIA GeForce RTX 4070 Super 12GB",
    slug: "rtx-4070-super",
    category: "GPU",
    brand: "NVIDIA",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60",
    currentPrice: 11500000,
    lowestPrice90d: 11000000,
    highestPrice90d: 12500000,
    averagePrice90d: 11800000,
    lowestPriceSeller: "Tokopedia (Nano Komputer)",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "Supply chain clearance for RTX 40-series is causing minor price cuts. However, high demand for 12GB VRAM models is cushioning the price drop.",
    recommendation: {
      decision: "WAIT",
      confidence: 75,
      reasoning: [
        "RTX 5070 launch is expected within 3-4 months, which will drive down 4070 Super pricing.",
        "Resellers are holding price margins on current stock.",
        "GDDR6X memory price hikes are keeping production costs flat."
      ]
    },
    lifecycle: {
      releaseDate: "2024-01-17",
      ageDays: 513,
      expectedReplacement: "Q1 2027",
      generationRoadmap: ["Ada Lovelace (Current)", "Blackwell (Future Q1 2027)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(11500000, "WAIT")
  },
  {
    id: "gpu-rx-7800-xt",
    name: "AMD Radeon RX 7800 XT 16GB",
    slug: "rx-7800-xt",
    category: "GPU",
    brand: "AMD",
    imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=60",
    currentPrice: 9200000,
    lowestPrice90d: 8900000,
    highestPrice90d: 9800000,
    averagePrice90d: 9400000,
    lowestPriceSeller: "Enterkomputer",
    lowestPriceLink: "https://www.enterkomputer.com",
    economicImpact: "AMD is preparing to clear warehouse stock for the RDNA4 RX 8800 XT launch. Expect active price cuts in retail channels over the next few weeks.",
    recommendation: {
      decision: "WAIT",
      confidence: 82,
      reasoning: [
        "RX 8800 XT launch next month will directly devalue current mid-range GPUs.",
        "Wait 30 days for clearance prices to take effect.",
        "Excellent 16GB VRAM buffer but older Ray Tracing performance compared to next-gen."
      ]
    },
    lifecycle: {
      releaseDate: "2023-09-06",
      ageDays: 1011,
      expectedReplacement: "July 2026 (1 month)",
      generationRoadmap: ["RDNA 3 (Current)", "RDNA 4 (Next Month - Rumored)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(9200000, "WAIT")
  },
  {
    id: "laptop-tuf-a15",
    name: "ASUS TUF Gaming A15 (Ryzen 5 7535HS / RTX 4050)",
    slug: "tuf-gaming-a15",
    category: "Laptop",
    brand: "ASUS",
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=60",
    currentPrice: 12400000,
    lowestPrice90d: 11900000,
    highestPrice90d: 13500000,
    averagePrice90d: 12800000,
    lowestPriceSeller: "ASUS Official Store Tokopedia",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "Older TSMC 6nm and 5nm nodes have excess capacity, leading to very low manufacturing costs for budget gaming components. Shipping volumes to Southeast Asia are high, keeping inventory elevated.",
    recommendation: {
      decision: "BUY",
      confidence: 89,
      reasoning: [
        "Selling close to the historic low in local marketplaces.",
        "Mature platform with high availability of spare parts and upgrade slots.",
        "Back-to-school bundle deals provide extra 8GB RAM for free."
      ]
    },
    lifecycle: {
      releaseDate: "2023-05-10",
      ageDays: 1130,
      expectedReplacement: "Q3 2026",
      generationRoadmap: ["TUF Series Gen 4 (Current)", "TUF Series Gen 5 (Future)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(12400000, "BUY")
  },
  {
    id: "laptop-legion-pro-5",
    name: "Lenovo Legion Pro 5 (Core i7-14700HX / RTX 4070)",
    slug: "legion-pro-5",
    category: "Laptop",
    brand: "Lenovo",
    imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60",
    currentPrice: 22500000,
    lowestPrice90d: 21900000,
    highestPrice90d: 24200000,
    averagePrice90d: 23000000,
    lowestPriceSeller: "Lenovo Authorized Store Shopee",
    lowestPriceLink: "https://shopee.co.id",
    economicImpact: "Intel 14th gen mobile inventory is high globally. Distributors are offering trade-in rebates to push stocks before Arrow Lake-HX mobile processors launch late this year.",
    recommendation: {
      decision: "BUY",
      confidence: 81,
      reasoning: [
        "High performance mobile gaming platform now discounted 8% from MSRP.",
        "Reseller discounts are stable across official channels.",
        "Intel HX mobile microcode updates have fully resolved stability concerns."
      ]
    },
    lifecycle: {
      releaseDate: "2024-01-08",
      ageDays: 522,
      expectedReplacement: "Q4 2026",
      generationRoadmap: ["Raptor Lake Refresh (Current)", "Arrow Lake-HX (Future Q4 2026)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(22500000, "BUY")
  },
  {
    id: "laptop-hp-victus-15",
    name: "HP Victus 15 (Core i5-13420H / RTX 3050)",
    slug: "hp-victus-15",
    category: "Laptop",
    brand: "HP",
    imageUrl: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600&auto=format&fit=crop&q=60",
    currentPrice: 9999000,
    lowestPrice90d: 9500000,
    highestPrice90d: 10999000,
    averagePrice90d: 10200000,
    lowestPriceSeller: "HP Official Store Tokopedia",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "As an entry-level last-gen laptop, components (RTX 3050 / Alder Lake 13th gen) are no longer in active primary production, causing remaining stock pricing to depend purely on retail clearance levels.",
    recommendation: {
      decision: "BUY",
      confidence: 87,
      reasoning: [
        "Available under Rp 10M, making it an excellent entry-level choice.",
        "VRAM is limited to 6GB, but ideal for casual e-sports and office tasks.",
        "Distributors are bundling official bags and MS Office licenses."
      ]
    },
    lifecycle: {
      releaseDate: "2023-06-01",
      ageDays: 1108,
      expectedReplacement: "Discontinued",
      generationRoadmap: ["Victus Series 13th Gen (Current)", "Victus Series Core Ultra (Future)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(9999000, "BUY")
  },
  {
    id: "laptop-macbook-air-m3",
    name: "Apple MacBook Air 13\" M3 (8GB/256GB)",
    slug: "macbook-air-m3",
    category: "Laptop",
    brand: "Apple",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
    currentPrice: 16200000,
    lowestPrice90d: 15800000,
    highestPrice90d: 17999000,
    averagePrice90d: 16800000,
    lowestPriceSeller: "iBox Indonesia",
    lowestPriceLink: "https://ibox.co.id",
    economicImpact: "TSMC N3B wafer yield improvements have kept Apple's manufacturing costs low. High retail inventory and competition among official dealers (iBox, Digimap) keep prices very competitive.",
    recommendation: {
      decision: "BUY",
      confidence: 90,
      reasoning: [
        "M3 Air is heavily discounted after the launch of M4 MacBook Pros.",
        "IDR strength reduces retail markups significantly.",
        "Perfect thin-and-light laptop for students with long battery life."
      ]
    },
    lifecycle: {
      releaseDate: "2024-03-04",
      ageDays: 466,
      expectedReplacement: "Q1 2027",
      generationRoadmap: ["M3 Air (Current)", "M4 Air (Future Q1 2027)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(16200000, "BUY")
  },
  {
    id: "cpu-core-i5-14600k",
    name: "Intel Core i5-14600K 14-Core",
    slug: "core-i5-14600k",
    category: "CPU",
    brand: "Intel",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
    currentPrice: 4700000,
    lowestPrice90d: 4550000,
    highestPrice90d: 5300000,
    averagePrice90d: 4900000,
    lowestPriceSeller: "Tokopedia (Nano Komputer)",
    lowestPriceLink: "https://www.tokopedia.com",
    economicImpact: "Intel's price adjustments to counter AMD's Zen 5 gaming performance have caused retail pricing to drop globally. Remaining stock is high, leading to additional distributor rebates.",
    recommendation: {
      decision: "BUY",
      confidence: 83,
      reasoning: [
        "Highly mature LGA1700 platform with affordable motherboard options.",
        "Prices have dropped by 12% over the last 90 days.",
        "Microcode stability patch is fully available and pre-installed on new motherboard stocks."
      ]
    },
    lifecycle: {
      releaseDate: "2023-10-17",
      ageDays: 970,
      expectedReplacement: "Q4 2024",
      generationRoadmap: ["Raptor Lake Refresh (Current)", "Arrow Lake (Future - Released)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(4700000, "BUY")
  },
  {
    id: "cpu-ryzen-7-5700x3d",
    name: "AMD Ryzen 7 5700X3D 8-Core",
    slug: "ryzen-7-5700x3d",
    category: "CPU",
    brand: "AMD",
    imageUrl: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=60",
    currentPrice: 3100000,
    lowestPrice90d: 2900000,
    highestPrice90d: 3300000,
    averagePrice90d: 3150000,
    lowestPriceSeller: "Shopee (Enterkomputer)",
    lowestPriceLink: "https://shopee.co.id",
    economicImpact: "High volume manufacturing on mature TSMC 7nm node allows AMD to supply this high-demand AM4 budget gaming CPU without cost spikes. Resellers maintain high volume with small profit margins.",
    recommendation: {
      decision: "BUY",
      confidence: 94,
      reasoning: [
        "The absolute best value gaming upgrade for existing AM4 platform users.",
        "Wafer cost is negligible, keeping retail prices highly stable.",
        "Strong secondary market demand keeps resale value high."
      ]
    },
    lifecycle: {
      releaseDate: "2024-01-31",
      ageDays: 499,
      expectedReplacement: "EOL",
      generationRoadmap: ["Zen 3 (Current)", "Zen 4/Zen 5 (Future Upgrade Paths)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(3100000, "BUY")
  },
  {
    id: "laptop-msi-claw",
    name: "MSI Claw A1M (Intel Core Ultra 7 155H)",
    slug: "msi-claw",
    category: "Laptop",
    brand: "MSI",
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=60",
    currentPrice: 8900000,
    lowestPrice90d: 8500000,
    highestPrice90d: 11900000,
    averagePrice90d: 9800000,
    lowestPriceSeller: "Pemmz Indonesia",
    lowestPriceLink: "https://www.pemmz.com",
    economicImpact: "Due to slow initial sales and intense competition from Steam Deck / ROG Ally, MSI has slashed distribution prices by up to 35% to clear inventory, making it a budget entry handheld now.",
    recommendation: {
      decision: "BUY",
      confidence: 78,
      reasoning: [
        "Deep retail clearance discount makes it the cheapest Core Ultra 7 handheld.",
        "Bios and driver updates have improved gaming frame rates by 20-30% since launch.",
        "Good option for budget portable gaming and productivity docking."
      ]
    },
    lifecycle: {
      releaseDate: "2024-03-08",
      ageDays: 462,
      expectedReplacement: "Q1 2027",
      generationRoadmap: ["Claw 1 (Current)", "Claw 8 AI (Future Q1 2027)"],
      status: "Active"
    },
    priceHistory: getPriceHistory(8900000, "BUY")
  }
];

export const mockNews: NewsIntel[] = [
  {
    id: "news-1",
    title: "TSMC Secures Advanced High-NA EUV Scanners, Bolstering Next-Gen 2nm Capacity",
    source: "Reuters",
    url: "https://www.reuters.com/technology/tsmc-secures-advanced-high-na-euv-scanners-2nm-capacity-2026-06-07/",
    published_at: "2026-06-07T14:30:00Z",
    sentiment: "Positive",
    sentimentScore: 0.75,
    impact: "High",
    affectedProducts: ["RTX 5070", "Ryzen 7 9800X3D", "RTX 5090", "RTX 5080"]
  },
  {
    id: "news-2",
    title: "GDDR7 Wafer Production Costs Spike 15% as Memory Manufacturers Shift Resources to High Bandwidth Memory (HBM)",
    source: "Bloomberg Technology",
    url: "https://www.bloomberg.com/news/articles/2026-06-06/gddr7-wafer-production-costs-spike-15-percent-hbm-shift",
    published_at: "2026-06-06T09:15:00Z",
    sentiment: "Negative",
    sentimentScore: -0.65,
    impact: "High",
    affectedProducts: ["RTX 5070", "RX 7900 XTX", "RTX 5090", "RTX 5080", "rx-8800xt", "rtx-4070-super"]
  },
  {
    id: "news-3",
    title: "Consumer Tech Logistics Congestion Eases as Maritime Container Rates Dip by 8%",
    source: "CNBC",
    url: "https://www.cnbc.com/2026/06/05/consumer-tech-logistics-congestion-eases-container-rates.html",
    published_at: "2026-06-05T18:45:00Z",
    sentiment: "Positive",
    sentimentScore: 0.45,
    impact: "Medium",
    affectedProducts: ["MacBook Pro M4", "RTX 5070", "Ryzen 7 9800X3D", "Ultra 9 285K", "macbook-pro-m4-max"]
  },
  {
    id: "news-4",
    title: "US Tariffs on Electronics Imports Spark Industry Worries Over Consumer Retail Pricing Spikes",
    source: "BBC News",
    url: "https://www.bbc.com/news/business-global-tariffs-semiconductors-impact-2026-06-04",
    published_at: "2026-06-04T11:00:00Z",
    sentiment: "Negative",
    sentimentScore: -0.80,
    impact: "High",
    affectedProducts: ["rtx-5070", "rtx-5090", "rtx-5080", "ultra-9-285k", "rtx-4070-super"]
  },
  {
    id: "news-5",
    title: "PC Market Recovery Stalls as Corporate Upgrades Slow Down Internationally",
    source: "CNN Business",
    url: "https://www.cnn.com/2026/06/03/tech/pc-market-growth-slows-q2-report/index.html",
    published_at: "2026-06-03T15:20:00Z",
    sentiment: "Neutral",
    sentimentScore: -0.10,
    impact: "Medium",
    affectedProducts: ["macbook-pro-m4", "rog-zephyrus-g16-hx370", "yoga-slim-7i-lunar-lake", "dell-xps-13-x-elite", "macbook-air-m3"]
  },
  {
    id: "news-6",
    title: "Intel Rebounds with Successful Arrow Lake Desktop Yields Exceeding Internal Forecasts",
    source: "Bloomberg Technology",
    url: "https://www.bloomberg.com/news/articles/2026-06-02/intel-arrow-lake-desktop-chip-yields-exceed-target",
    published_at: "2026-06-02T10:15:00Z",
    sentiment: "Positive",
    sentimentScore: 0.60,
    impact: "Medium",
    affectedProducts: ["ultra-9-285k", "ultra-7-265k", "core-i5-14600k"]
  },
  {
    id: "news-7",
    title: "TSMC Weighs Global Wafer Price Hikes to Offset Rising Local Electricity Tariffs in Taiwan",
    source: "BBC News",
    url: "https://www.bbc.com/news/technology-tsmc-price-hikes-taiwan-power-grid-2026-05-30",
    published_at: "2026-05-30T08:00:00Z",
    sentiment: "Negative",
    sentimentScore: -0.50,
    impact: "High",
    affectedProducts: ["rtx-5090", "rtx-5080", "ryzen-7-9800x3d", "macbook-pro-m4-max"]
  },
  {
    id: "news-8",
    title: "Tech Giants Invest Billions in Custom AI Silicon, Squeezing Consumer GPU Fab Allocations",
    source: "Financial Times",
    url: "https://www.ft.com/content/semiconductor-capacity-squeezed-by-hyperscalers-ai-2026-05-28",
    published_at: "2026-05-28T09:40:00Z",
    sentiment: "Negative",
    sentimentScore: -0.70,
    impact: "High",
    affectedProducts: ["rtx-5090", "rtx-5080", "rx-8800xt", "ultra-9-285k"]
  },
  {
    id: "news-9",
    title: "Handheld Gaming PC Segment Explodes as MSI and Competitors Prepare Next-Generation Silicon Refreshes",
    source: "TechCrunch",
    url: "https://techcrunch.com/2026/05/25/handheld-pc-market-growth-msi-claw-rog-ally-refreshes/",
    published_at: "2026-05-25T14:10:00Z",
    sentiment: "Positive",
    sentimentScore: 0.80,
    impact: "Medium",
    affectedProducts: ["msi-claw"]
  },
  {
    id: "news-10",
    title: "DRAM and NAND Flash Spot Prices Slide 5% on Sluggish Retail Demand, Easing Component Costs",
    source: "Reuters",
    url: "https://www.reuters.com/technology/dram-nand-flash-spot-prices-slide-retail-overstock-2026-05-22/",
    published_at: "2026-05-22T16:30:00Z",
    sentiment: "Positive",
    sentimentScore: 0.55,
    impact: "Medium",
    affectedProducts: ["macbook-pro-m4", "macbook-pro-m4-max", "tuf-gaming-a15", "legion-pro-5", "hp-victus-15"]
  }
];

export const mockCommunity: CommunityIntel[] = [
  {
    id: "comm-1",
    title: "Is it worth upgrading from RTX 3070 to RTX 5070 right now at Rp 9.8M?",
    platform: "Reddit",
    upvotes: 482,
    comments: 154,
    sentiment: 0.8,
    hypeScore: 88,
    supplyConcernScore: 24,
    posted_at: "2026-06-07T16:00:00Z"
  },
  {
    id: "comm-2",
    title: "Ryzen 9800X3D stock shortages reported at major Indonesian tech retailers",
    platform: "Reddit",
    upvotes: 312,
    comments: 98,
    sentiment: -0.4,
    hypeScore: 95,
    supplyConcernScore: 82,
    posted_at: "2026-06-06T20:30:00Z"
  },
  {
    id: "comm-3",
    title: "Official Discord Discussion: AMD RDNA4 rumored specifications leaks look insane",
    platform: "Discord",
    upvotes: 0,
    comments: 420,
    sentiment: 0.6,
    hypeScore: 92,
    supplyConcernScore: 15,
    posted_at: "2026-06-07T02:00:00Z"
  }
];

export const mockMarket: MarketIntel = {
  semiconductorTrend: "Rising production capacity for 2nm/3nm nodes at TSMC; older nodes are stabilizing.",
  memoryTrend: "GDDR7 and DDR5 wafer prices are trending upward due to fab prioritization of enterprise AI HBM chips.",
  supplyChainRisk: "Medium - Minor container shipping delays in Southeast Asian ports, offset by lower air freight rates.",
  currencyImpact: "IDR holds steady against the USD, reducing importing premium variance.",
  inflationImpact: "Global tech components inflation down to 2.4% YoY, stabilizing general product MSRPs."
};
