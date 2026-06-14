"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Search, Cpu, Laptop, TrendingDown, Sparkles, 
  ArrowRight, ShieldCheck, Zap, Server, CheckCircle2, Loader2, AlertCircle
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"ALL" | "GPU" | "CPU" | "Laptop" | "RAM" | "SSD" | "Monitor" | "Motherboard" | "PSU" | "Case" | "Peripherals">("ALL");
  const [products, setProducts] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // AI Search & Extraction States
  const [aiLoading, setAiLoading] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [aiError, setAiError] = useState("");

  const handleAISearch = async (query: string) => {
    if (!query || !query.trim()) return;
    setAiLoading(true);
    setAiError("");
    setAiStep(0);

    // Increment progress steps periodically
    const timer = setInterval(() => {
      setAiStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 2500);

    try {
      const res = await fetch("http://localhost:8000/api/products/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim() }),
      });

      clearInterval(timer);
      if (res.ok) {
        const newProduct = await res.json();
        // Insert analyzed product into catalog
        setProducts((prev) => [newProduct, ...prev]);
        // Navigate directly to details page
        router.push(`/product/${newProduct.slug}`);
      } else {
        const errData = await res.json();
        setAiError(errData.detail || "AI pricing scan failed. Try a different query.");
        setAiLoading(false);
      }
    } catch (e) {
      clearInterval(timer);
      setAiError("Backend communication error. Make sure FastAPI server on port 8000 is active.");
      setAiLoading(false);
    }
  };

  // Fetch products from real backend API
  React.useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/products");
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (e) {
        console.error("Failed to fetch products:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Fetch news from real backend API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/news");
        if (res.ok) {
          const data = await res.json();
          setNews(data);
        }
      } catch (e) {
        console.error("Failed to fetch news:", e);
      }
    };
    fetchNews();
  }, []);

  // Filtering products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "ALL" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, products]);

  // Formatter for Currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  // Helper for Recommendation Badges
  const getBadgeStyle = (product: any) => {
    if (product.lifecycle?.status === "Rumored") {
      return {
        bg: "bg-purple-500/15 text-purple-400 border-purple-500/20",
        glow: "glow-purple",
        text: "LAUNCH RUMOR"
      };
    }
    switch (product.recommendation?.decision) {
      case "BUY":
        return {
          bg: "bg-success/10 text-success border-success/30",
          glow: "glow-green",
          text: "BUY Now"
        };
      case "WAIT":
        return {
          bg: "bg-warning/10 text-warning border-warning/30",
          glow: "glow-yellow",
          text: "WAIT"
        };
      case "AVOID":
        return {
          bg: "bg-danger/10 text-danger border-danger/30",
          glow: "glow-red",
          text: "AVOID"
        };
      default:
        return {
          bg: "bg-card border-card-border text-muted",
          glow: "",
          text: "UNKNOWN"
        };
    }
  };



  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative flex flex-col items-center text-center pt-8 pb-12 overflow-hidden">
        {/* Glow background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px] pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-purple-600/5 blur-[80px] pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-card-border bg-card/60 text-muted text-xs font-medium mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-ping" />
          Market Intelligence Feed Live
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl leading-[1.15]">
          Buy Tech Hardware at the <br />
          <span className="bg-gradient-to-r from-blue-400 via-primary to-purple-500 bg-clip-text text-transparent">
            Absolute Perfect Time
          </span>
        </h1>
        
        <p className="mt-6 text-base sm:text-lg text-muted max-w-xl">
          Smart purchase planning. Pricle monitors retail prices, supply chain nodes, and global trends to help you decide when to buy.
        </p>

        {/* Search Bar Widget */}
        <div className="mt-10 w-full max-w-2xl px-4">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                const hasLocal = products.some(p => 
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  p.brand.toLowerCase().includes(searchQuery.toLowerCase())
                );
                if (!hasLocal) {
                  handleAISearch(searchQuery);
                }
              }
            }}
            className="relative flex items-center rounded-2xl glass-panel p-2 shadow-2xl focus-within:ring-2 focus-within:ring-primary/50 transition-all duration-300"
          >
            <Search className="h-5 w-5 text-muted ml-3" />
            <input
              type="text"
              placeholder="Search local or scan ANY product (e.g. Indomie, Gold, Bitcoin)..."
              className="w-full bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-foreground px-3 py-3 text-sm placeholder:text-muted"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="button"
              onClick={() => handleAISearch(searchQuery)}
              disabled={!searchQuery.trim()}
              className="flex items-center gap-1.5 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-30 disabled:pointer-events-none text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95 shrink-0 mr-1"
            >
              <Search className="h-3.5 w-3.5" />
              Deep Scan
            </button>
          </form>
        </div>

        {/* Category quick selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {(["ALL", "GPU", "CPU", "Laptop", "RAM", "SSD", "Monitor", "Motherboard", "PSU", "Case", "Peripherals"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                  : "bg-card/40 border-card-border text-muted hover:text-white hover:border-muted/30"
              }`}
            >
              {cat === "ALL" ? "All Components" : cat}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Trending & Search Results Section */}
      <section id="products" className="space-y-6">
        <div className="flex items-center justify-between border-b border-card-border pb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              {searchQuery ? "Search Results" : "Trending Hardware Analysis"}
            </h2>
            <p className="text-xs text-muted">Market forecasts updated daily</p>
          </div>
          <span className="text-xs text-primary font-medium">{filteredProducts.length} items found</span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((product) => {
              const badge = getBadgeStyle(product);
              return (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group relative flex flex-col sm:flex-row gap-5 p-5 rounded-2xl glass-panel hover:bg-card/60 transition-all duration-300 hover:scale-[1.01]"
                >
                  {/* Glowing card border on hover */}
                  <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none -z-10 ${badge.glow}`} />

                  {/* Image container */}
                  <div className="relative w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-card/85 flex-shrink-0">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/60 text-white uppercase tracking-wider">
                      {product.category}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col justify-between flex-grow space-y-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-primary">{product.brand}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badge.bg}`}>
                          {badge.text}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors mt-1">
                        {product.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between border-t border-card-border/50 pt-2.5">
                      <div>
                        <p className="text-[10px] text-muted">CURRENT PRICE</p>
                        <p className="text-sm font-semibold text-white">{formatCurrency(product.currentPrice)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-muted">90D LOWEST</p>
                        <p className="text-xs text-success font-medium">{formatCurrency(product.lowestPrice90d)}</p>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <span className="inline-flex items-center gap-0.5 text-xs text-primary font-medium">
                          Analyze
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-16 glass-panel rounded-2xl px-6 space-y-5 animate-scale-in">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
              <Search className="h-8 w-8" />
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className="text-lg font-bold text-white">Item not in our local database</h3>
              <p className="text-muted text-xs leading-relaxed">
                We couldn't find a local catalog product matching <span className="text-primary font-semibold">"{searchQuery}"</span>. Run a real-time deep search to scan Google News, parse pricing indices, and construct a live price trend model.
              </p>
            </div>
            <button 
              onClick={() => handleAISearch(searchQuery)}
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl text-xs font-bold shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-1.5"
            >
              <Search className="h-4 w-4" /> Start Real-Time Price Scan
            </button>
          </div>
        )}
      </section>

      {/* 3. AI Insights & Recent Price Drops Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Recent Price Drops */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border-b border-card-border pb-4">
            <h2 className="text-lg font-bold">Recent Price Drops</h2>
            <p className="text-xs text-muted">Biggest discounts detected in the last 48 hours</p>
          </div>

          <div className="space-y-4">
            {products.slice(0, 3).map((prod) => {
              const discountPercent = Math.round(((prod.highestPrice90d - prod.currentPrice) / prod.highestPrice90d) * 100);
              return (
                <Link
                  key={prod.id}
                  href={`/product/${prod.slug}`}
                  className="flex items-center justify-between p-4 rounded-xl glass-panel hover:bg-card/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <TrendingDown className="h-5 w-5 text-success" />
                    <div>
                      <p className="text-xs text-muted uppercase font-bold tracking-wider">{prod.brand}</p>
                      <h4 className="text-sm font-semibold text-white">{prod.name}</h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-danger line-through">{formatCurrency(prod.highestPrice90d)}</p>
                    <p className="text-sm font-bold text-success">
                      {formatCurrency(prod.currentPrice)} <span className="text-xs">(-{discountPercent}%)</span>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Column: AI Intel Bulletin */}
        <div className="space-y-6">
          <div className="border-b border-card-border pb-4">
            <h2 className="text-lg font-bold">Market Intel Bulletin</h2>
            <p className="text-xs text-muted">Global market & supply chain highlights</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl space-y-4">
            {news.slice(0, 2).map((n: any) => (
              <div key={n.id} className="space-y-2 border-b border-card-border/50 pb-4 last:border-0 last:pb-0">
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                  n.sentiment === "Positive" ? "bg-success/15 text-success" : n.sentiment === "Negative" ? "bg-danger/15 text-danger" : "bg-warning/15 text-warning"
                }`}>
                  {n.sentiment?.toUpperCase() || "NEUTRAL"} SENTIMENT
                </span>
                <h4 className="text-xs font-semibold text-white leading-relaxed">{n.title}</h4>
                <div className="flex items-center justify-between text-[10px] text-muted">
                  <span>Source: {n.source}</span>
                  <Link href="/news" className="hover:text-primary transition-colors">Read intel &rarr;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>



      {/* 5. Trust & Security Banner */}
      <section className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl border border-card-border/60 bg-card/25 gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-primary flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-white">Safe, Cryptographically Verified & Secured</h4>
            <p className="text-xs text-muted">All session keys are encrypted; OAuth & rate-limits guarantee platform defense.</p>
          </div>
        </div>
        <Link href="/alerts" className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
          Configure Alert Endpoints <ArrowRight className="h-3 w-3" />
        </Link>
      </section>

      {/* Immersive AI Loading Overlay */}
      {aiLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/80 backdrop-blur-lg animate-scale-in">
          <div className="w-full max-w-md p-8 rounded-3xl glass-panel border border-primary/25 shadow-2xl space-y-6 text-center">
            <div className="relative flex justify-center py-6">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/20">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold tracking-tight text-white flex items-center justify-center gap-1.5">
                <Loader2 className="h-5 w-5 text-primary animate-spin" />
                Market Scan Analysis
              </h3>
              <p className="text-sm text-primary font-medium">Scanning for "{searchQuery}"</p>
            </div>

            {/* Progress steps */}
            <div className="space-y-3.5 text-left bg-[#0b0f19]/50 p-4.5 rounded-2xl border border-card-border/80">
              {[
                "Scraping real-time Google News RSS articles...",
                "Analyzing trade geopolitics & market sentiment...",
                "Extracting estimated pricing & history models...",
                "Calculating price forecasts & purchase recommendations..."
              ].map((stepText, idx) => {
                const isCompleted = aiStep > idx;
                const isActive = aiStep === idx;
                return (
                  <div key={idx} className="flex items-center gap-3 transition-opacity duration-300">
                    <div className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-300 border ${
                      isCompleted 
                        ? "bg-success border-success text-white" 
                        : isActive 
                          ? "bg-primary/20 border-primary text-primary animate-pulse" 
                          : "border-muted/30 text-muted"
                    }`}>
                      {isCompleted ? "✓" : idx + 1}
                    </div>
                    <span className={`text-xs ${isCompleted ? "text-success font-medium" : isActive ? "text-white font-semibold" : "text-muted"}`}>
                      {stepText}
                    </span>
                  </div>
                );
              })}
            </div>
            
            {/* Error display inside modal */}
            {aiError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-danger/10 border border-danger/20 rounded-xl text-left text-danger text-xs">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold">Scan Error</p>
                  <p className="text-muted leading-relaxed">{aiError}</p>
                  <button 
                    onClick={() => setAiLoading(false)}
                    className="mt-1.5 px-3 py-1 bg-danger/20 hover:bg-danger/30 text-danger rounded-md text-[10px] font-bold uppercase transition-colors"
                  >
                    Close Panel
                  </button>
                </div>
              </div>
            )}
            
            {!aiError && (
              <p className="text-[10px] text-muted uppercase tracking-wider">Please wait, this will take about 8-10 seconds</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
