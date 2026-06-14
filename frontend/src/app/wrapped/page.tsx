"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Sparkles, TrendingUp, TrendingDown, ArrowLeft, ArrowRight, 
  Zap, Calendar, Globe, AlertTriangle, ShieldCheck, Loader2, Play 
} from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer 
} from "recharts";

export default function WrappedPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [query, setQuery] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [analyzedProduct, setAnalyzedProduct] = useState<any>(null);
  const [scanError, setScanError] = useState("");

  const totalSlides = 5;

  // Auto-step indicator text
  const stepTexts = [
    "Scraping real-time Google News RSS articles...",
    "Analyzing trade geopolitics & market sentiment...",
    "Extracting estimated pricing & history models...",
    "Generating AI forecasts & purchase recommendations..."
  ];

  const handleGenerateCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setAnalyzing(true);
    setScanError("");
    setScanStep(0);
    setAnalyzedProduct(null);

    const timer = setInterval(() => {
      setScanStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 2200);

    try {
      const res = await fetch("http://localhost:8000/api/products/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim() }),
      });

      clearInterval(timer);
      if (res.ok) {
        const data = await res.json();
        setAnalyzedProduct(data);
      } else {
        const err = await res.json();
        setScanError(err.detail || "Failed to scan product. Try another item name.");
      }
    } catch (err) {
      clearInterval(timer);
      setScanError("Connection failed. Ensure the backend FastAPI server on port 8000 is active.");
    } finally {
      setAnalyzing(false);
    }
  };

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="relative min-h-[80vh] flex flex-col justify-center items-center overflow-hidden py-10 w-full">
      {/* Background Orbits & Glowing blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none -z-20 animate-float" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none -z-20 animate-float" style={{ animationDelay: "2s" }} />

      {/* Progress Bar (Instagram Stories Style) */}
      <div className="absolute top-0 left-0 right-0 flex gap-2 p-4 max-w-xl mx-auto z-20">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <div 
            key={idx} 
            className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden cursor-pointer"
            onClick={() => setCurrentSlide(idx)}
          >
            <div 
              className={`h-full bg-gradient-to-r from-primary to-purple-500 transition-all duration-300 ${
                idx < currentSlide 
                  ? "w-full" 
                  : idx === currentSlide 
                    ? "w-full animate-pulse" 
                    : "w-0"
              }`} 
            />
          </div>
        ))}
      </div>

      {/* Slide Container */}
      <div className="w-full max-w-xl p-6 relative z-10 min-h-[460px] flex items-center justify-center">
        
        {/* SLIDE 0: Welcome / Hero */}
        {currentSlide === 0 && (
          <div className="text-center space-y-6 animate-scale-in">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Pricle AI Market Review
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none bg-gradient-to-r from-white via-blue-200 to-purple-400 bg-clip-text text-transparent">
              2026 MARKET <br />
              WRAPPED
            </h1>
            <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
              Global supply chain shocks, tariffs, and AI chip wars reshaped the retail landscape. Let's see the macro statistics and scan any item in the world.
            </p>
            <button 
              onClick={nextSlide}
              className="px-6 py-3 bg-gradient-to-r from-primary to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-1.5"
            >
              Get Started <Play className="h-3 w-3 fill-current" />
            </button>
          </div>
        )}

        {/* SLIDE 1: Turbulence */}
        {currentSlide === 1 && (
          <div className="space-y-6 w-full animate-slide-in">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <TrendingUp className="text-danger h-6 w-6" />
              1. Market Volatility Peak
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              The semiconductor packaging shortages and wafer price hikes in Q1 2026 caused high price swings across general computer hardware.
            </p>
            <div className="space-y-3">
              {[
                { name: "GPUs (Blackwell/RDNA)", stat: "+28% Price Swing", reason: "TSMC packaging shortages" },
                { name: "SSDs / NAND", stat: "+18% Surge", reason: "Samsung wafer factory restrictions" },
                { name: "DDR5 RAM", stat: "+15% Fluctuation", reason: "GDDR7 production ramp delays" }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 rounded-xl border border-card-border bg-card/60">
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.name}</h4>
                    <p className="text-[10px] text-muted">{item.reason}</p>
                  </div>
                  <span className="text-xs font-black text-danger bg-danger/10 px-2.5 py-1 rounded-full border border-danger/20">{item.stat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 2: Opportunities */}
        {currentSlide === 2 && (
          <div className="space-y-6 w-full animate-slide-in">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <TrendingDown className="text-success h-6 w-6" />
              2. Best Buy Opportunities
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              In April, mature fab capacities (like 5nm/7nm) reached surplus, pushing prices of previous-generation components to historic lows.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-card-border bg-card/60 space-y-2">
                <span className="text-[10px] text-success font-bold uppercase tracking-wider">Best Deal</span>
                <h4 className="text-xs font-bold text-white">RTX 4070 Super</h4>
                <p className="text-[10px] text-muted">Dropped to 10M IDR due to RTX 5070 market positioning.</p>
              </div>
              <div className="p-4 rounded-xl border border-card-border bg-card/60 space-y-2">
                <span className="text-[10px] text-success font-bold uppercase tracking-wider">Storage Cuts</span>
                <h4 className="text-xs font-bold text-white">WD Black SN850X</h4>
                <p className="text-[10px] text-muted">Clearing out inventory for PCIe Gen5 upgrades.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-success/30 bg-success/5 text-center">
              <p className="text-[11px] text-success font-semibold">
                🎯 Our AI's BUY recommendations successfully predicted retail bottom prices with 84% accuracy in 2026.
              </p>
            </div>
          </div>
        )}

        {/* SLIDE 3: Geopolitical Storms */}
        {currentSlide === 3 && (
          <div className="space-y-6 w-full animate-slide-in">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Globe className="text-primary h-6 w-6" />
              3. Geopolitical Storms
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Global political adjustments directly impacted pricing components. Here are the key events tracked by Pricle AI:
            </p>
            <div className="space-y-3">
              {[
                { title: "Semiconductor Tariffs", impact: "10% price markup on imported casings & PSUs in early Q2." },
                { title: "Taiwan Strait Scrutiny", impact: "Enterprise chip hoarding raised raw component materials costs by 6%." },
                { title: "Suez/Red Sea Shipping Charges", impact: "Ocean freight rerouting added ~5% to shipping expenses across Asia." }
              ].map((event, idx) => (
                <div key={idx} className="flex gap-3 p-3.5 rounded-xl border border-card-border bg-card/40">
                  <div className="p-2 h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{event.title}</h4>
                    <p className="text-[11px] text-muted mt-0.5 leading-relaxed">{event.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 4: Custom AI product generator form */}
        {currentSlide === 4 && (
          <div className="space-y-6 w-full animate-slide-in">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white flex items-center justify-center gap-2">
                <TrendingUp className="text-primary h-6 w-6" />
                4. Search Product Market Card
              </h2>
              <p className="text-xs text-muted">
                Input any item in the world. Pricle scans real-time news, checks geopolitics, and compiles its custom market index.
              </p>
            </div>

            {!analyzedProduct && (
              <form onSubmit={handleGenerateCard} className="space-y-4">
                <div className="relative flex items-center rounded-2xl glass-panel p-2 shadow-2xl focus-within:ring-2 focus-within:ring-primary/50 transition-all duration-300">
                  <input
                    type="text"
                    placeholder="Enter any product (e.g. iPhone 16, Indomie, Gold, Bitcoin)..."
                    className="w-full bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-foreground px-4 py-3.5 text-sm placeholder:text-muted"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={analyzing}
                  />
                  <button
                    type="submit"
                    disabled={analyzing || !query.trim()}
                    className="flex items-center gap-1.5 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-30 disabled:pointer-events-none text-white text-xs font-semibold px-5 py-3 rounded-xl transition-all shadow-md active:scale-95 shrink-0 mr-1"
                  >
                    Generate Card
                  </button>
                </div>

                {/* Local Loader inside the slide */}
                {analyzing && (
                  <div className="p-6 rounded-2xl bg-[#0b0f19]/80 border border-primary/20 space-y-4 text-center">
                    <Loader2 className="h-7 w-7 animate-spin mx-auto text-primary" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-white">{stepTexts[scanStep]}</p>
                      <p className="text-[9px] text-muted uppercase tracking-wider">Running live market indexation</p>
                    </div>
                  </div>
                )}

                {scanError && (
                  <div className="flex items-center gap-2 p-3 bg-danger/10 border border-danger/20 rounded-xl text-danger text-xs">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                    <span>{scanError}</span>
                  </div>
                )}
              </form>
            )}

            {/* Analyzed Product Wrapped Card Rendering */}
            {analyzedProduct && (
              <div className="w-full rounded-2xl border border-primary/25 bg-gradient-to-br from-card to-[#0b0f19] p-5 space-y-4 relative overflow-hidden shadow-2xl animate-scale-in">
                {/* Subtle blue glow */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-primary/10 blur-2xl rounded-full" />
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest">
                      {analyzedProduct.category}
                    </span>
                    <h3 className="text-lg font-black text-white mt-1.5">{analyzedProduct.name}</h3>
                    <p className="text-[10px] text-muted">Brand: {analyzedProduct.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-muted uppercase tracking-wider">MARKET RECOMMENDATION</p>
                    <span className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border mt-1 select-none ${
                      analyzedProduct.recommendation.decision === "BUY" 
                        ? "bg-success/10 text-success border-success/30"
                        : analyzedProduct.recommendation.decision === "WAIT"
                          ? "bg-warning/10 text-warning border-warning/30"
                          : "bg-danger/10 text-danger border-danger/30"
                    }`}>
                      {analyzedProduct.recommendation.decision} ({analyzedProduct.recommendation.confidence}%)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-2 border-y border-card-border/50 text-center">
                  <div>
                    <span className="text-[9px] text-muted uppercase">Estimated Current Price</span>
                    <p className="text-sm font-black text-white mt-0.5">{formatCurrency(analyzedProduct.currentPrice)}</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted uppercase">Lowest Seller</span>
                    <p className="text-sm font-bold text-primary mt-0.5 truncate max-w-[150px] mx-auto">
                      {analyzedProduct.lowestPriceSeller || "Local Retailer"}
                    </p>
                  </div>
                </div>

                {/* Render Micro Price History Chart */}
                <div className="space-y-1">
                  <span className="text-[9px] text-muted uppercase tracking-wider block">Real-Time Price Trend (90 days + Forecasts)</span>
                  <div className="h-28 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={analyzedProduct.priceHistory}>
                        <XAxis dataKey="date" stroke="#4b5563" fontSize={8} tickLine={false} axisLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: "#0b0f19", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px" }}
                          labelStyle={{ fontSize: 10, color: "#fff" }}
                          itemStyle={{ fontSize: 10 }}
                        />
                        <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} dot={{ r: 1 }} activeDot={{ r: 3 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-card/50 p-3 rounded-xl border border-card-border/50 text-[10px] text-muted leading-relaxed">
                  <span className="font-bold text-white block mb-0.5">Geopolitical / Economic Impact:</span>
                  {analyzedProduct.economicImpact}
                </div>

                <div className="flex gap-2">
                  <Link 
                    href={`/product/${analyzedProduct.slug}`}
                    className="flex-1 py-2 px-3 bg-primary hover:bg-blue-600 text-white rounded-lg text-center text-xs font-bold transition-all shadow-md"
                  >
                    View Full Intel Details
                  </Link>
                  <button 
                    onClick={() => {
                      setAnalyzedProduct(null);
                      setQuery("");
                    }}
                    className="py-2 px-3 bg-card border border-card-border hover:bg-card/75 text-white rounded-lg text-xs font-bold transition-all"
                  >
                    Scan Another
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Navigation Controls */}
      <div className="flex gap-4 mt-8 z-10">
        {currentSlide > 0 && (
          <button 
            onClick={prevSlide}
            className="p-3 bg-card border border-card-border hover:border-muted/30 text-white rounded-2xl transition-all active:scale-95 flex items-center justify-center"
            aria-label="Previous slide"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        {currentSlide < totalSlides - 1 && (
          <button 
            onClick={nextSlide}
            className="px-6 py-3 bg-card border border-card-border hover:border-muted/30 text-white rounded-2xl font-bold transition-all active:scale-95 flex items-center justify-center gap-1.5 text-sm cursor-pointer"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

    </div>
  );
}
