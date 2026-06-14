"use client";

import React, { useState, use, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Bell, Calendar, HelpCircle, 
  TrendingUp, Activity, CheckCircle2, ChevronRight, RefreshCw, Loader2, Sparkles
} from "lucide-react";
import PriceChart from "../../../components/charts/PriceChart";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductAnalysisPage({ params }: PageProps) {
  // Resolve params using React.use()
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch product from real backend API
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/products/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (e) {
        console.error("Failed to fetch product:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleReAnalyze = async () => {
    if (!product) return;
    setRefreshing(true);
    try {
      const res = await fetch("http://localhost:8000/api/products/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: product.name })
      });
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      }
    } catch (e) {
      console.error("Failed to re-analyze product:", e);
    } finally {
      setRefreshing(false);
    }
  };

  // Alert form state
  const [alertPrice, setAlertPrice] = useState("");
  const [alertChannels, setAlertChannels] = useState<string[]>(["email"]);
  const [alertCreated, setAlertCreated] = useState(false);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Loading...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p className="text-muted text-sm">We couldn't find details for "{slug}".</p>
        <Link href="/" className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-semibold">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  // Formatting helper
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  const getRecommendationTheme = (decision: "BUY" | "WAIT" | "AVOID") => {
    switch (decision) {
      case "BUY":
        return {
          bg: "bg-success/10 border-success/30",
          text: "text-success",
          glow: "glow-green",
          badge: "BUY NOW",
          description: "Market conditions suggest this is an optimal buying window. Further price drops are unlikely to offset waiting costs."
        };
      case "WAIT":
        return {
          bg: "bg-warning/10 border-warning/30",
          text: "text-warning",
          glow: "glow-yellow",
          badge: "WAIT & WATCH",
          description: "Prices are highly likely to decline in the coming weeks. Consider waiting for upcoming releases or sales."
        };
      case "AVOID":
        return {
          bg: "bg-danger/10 border-danger/30",
          text: "text-danger",
          glow: "glow-red",
          badge: "AVOID NOW",
          description: "Prices are inflated or upcoming hardware upgrades make this model obsolete. Do not purchase at current levels."
        };
    }
  };

  const recTheme = product.recommendation 
    ? getRecommendationTheme(product.recommendation.decision)
    : {
        bg: "bg-card border-card-border",
        text: "text-muted",
        glow: "",
        badge: "UNKNOWN",
        description: "No AI recommendation available at this time."
      };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertPrice) return;
    setAlertCreated(true);
    setTimeout(() => setAlertCreated(false), 5000);
  };

  const handleChannelToggle = (channel: string) => {
    if (alertChannels.includes(channel)) {
      setAlertChannels(alertChannels.filter(c => c !== channel));
    } else {
      setAlertChannels([...alertChannels, channel]);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Back to landing */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to dashboard
      </Link>

      {/* Launch Rumor Alert Banner */}
      {product.lifecycle.status === "Rumored" && (
        <div className="p-6 rounded-2xl border border-purple-500/30 bg-purple-950/15 glow-purple space-y-3">
          <h2 className="text-lg font-bold text-purple-400 flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-500/20 text-purple-400 text-xs font-black">!</span>
            Upcoming Launch Rumor & Intel
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {product.launchTimeline || "This product has not launched yet. Prices are estimated based on global semiconductor capacity and factory rumors."}
          </p>
        </div>
      )}

      {/* Main Grid: Info header & recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Title & Chart */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">{product.category} &bull; {product.brand}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  <Activity className="h-3 w-3" />
                  Real-Time Feed Scan
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{product.name}</h1>
            </div>
            <button
              onClick={handleReAnalyze}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer shrink-0"
            >
              {refreshing ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Refreshing...
                </>
              ) : (
                <>
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh Market Intel
                </>
              )}
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl glass-panel flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Current Price</span>
                <span className="text-base sm:text-lg font-extrabold text-white mt-1 block">
                  {formatCurrency(product.currentPrice)}
                </span>
              </div>
              {product.lowestPriceLink && (
                <a 
                  href={product.lowestPriceLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[10px] text-primary hover:underline font-bold mt-2 inline-flex items-center gap-0.5"
                >
                  Buy: {product.lowestPriceSeller || "View Deal"} &rarr;
                </a>
              )}
            </div>
            <div className="p-4 rounded-xl glass-panel">
              <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">90d Lowest</span>
              <span className="text-base sm:text-lg font-extrabold text-success mt-1 block">
                {formatCurrency(product.lowestPrice90d)}
              </span>
            </div>
            <div className="p-4 rounded-xl glass-panel">
              <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">90d Highest</span>
              <span className="text-base sm:text-lg font-extrabold text-danger mt-1 block">
                {formatCurrency(product.highestPrice90d)}
              </span>
            </div>
            <div className="p-4 rounded-xl glass-panel">
              <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">90d Average</span>
              <span className="text-base sm:text-lg font-extrabold text-muted mt-1 block">
                {formatCurrency(product.averagePrice90d)}
              </span>
            </div>
          </div>

          {/* Interactive Chart */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-muted uppercase tracking-wider">Price History & Forecasts</h3>
              <span className="text-xs text-primary flex items-center gap-1">
                <Activity className="h-3.5 w-3.5" /> Showing past 90 days + 90-day forecast
              </span>
            </div>
            <PriceChart data={product.priceHistory} />
          </div>

        </div>

        {/* Right Column: AI recommendation widget & Alert box */}
        <div className="space-y-6">
          
          {/* AI Decision Box */}
          <div className={`p-6 rounded-2xl border ${recTheme.bg} ${recTheme.glow} space-y-5 relative overflow-hidden`}>
            <div>
              <span className="text-xs font-bold text-muted uppercase block">Market Recommendation</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className={`text-4xl font-black tracking-tight ${recTheme.text}`}>
                  {recTheme.badge}
                </span>
                <span className="text-xs font-bold text-white px-2 py-0.5 rounded bg-white/10">
                  Confidence: {product.recommendation?.confidence || 0}%
                </span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-white/10 rounded-full h-1.5 mt-4">
                <div 
                  className={`h-1.5 rounded-full ${
                    product.recommendation?.decision === "BUY" ? "bg-success" : 
                    product.recommendation?.decision === "WAIT" ? "bg-warning" : "bg-danger"
                  }`}
                  style={{ width: `${product.recommendation?.confidence || 0}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-foreground/90 leading-relaxed border-t border-white/5 pt-4">
              {recTheme.description}
            </p>

            <div className="space-y-3">
              <span className="text-[10px] font-bold text-muted uppercase block tracking-wider">Market Signals Analysed</span>
              <ul className="space-y-2">
                {product.recommendation?.reasoning?.map((reason: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Global Economic Impact Card */}
          {product.economicImpact && (
            <div className="p-6 rounded-2xl glass-panel space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-success" /> Global Economic & Supply Impact
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {product.economicImpact}
              </p>
            </div>
          )}

          {/* Smart Alert creator */}
          <div className="p-6 rounded-2xl glass-panel space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Bell className="h-4 w-4 text-primary" /> Create Smart Price Alert
              </h3>
              <p className="text-xs text-muted mt-1">
                We will notify you instantly when this product drops below your target.
              </p>
            </div>

            <form onSubmit={handleCreateAlert} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-muted block mb-1">TARGET PRICE (IDR)</label>
                <input
                  type="number"
                  placeholder="e.g. 9500000"
                  className="w-full bg-card border border-card-border rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
                  value={alertPrice}
                  onChange={(e) => setAlertPrice(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-muted block mb-2">NOTIFICATION CHANNELS</label>
                <div className="flex flex-wrap gap-2">
                  {["email", "telegram", "discord"].map((channel) => (
                    <button
                      type="button"
                      key={channel}
                      onClick={() => handleChannelToggle(channel)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        alertChannels.includes(channel)
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-card-border text-muted"
                      }`}
                    >
                      {channel.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 text-xs font-bold text-white transition-colors shadow-md"
              >
                Create Alert
              </button>
            </form>

            {alertCreated && (
              <div className="p-3 bg-success/15 border border-success/30 rounded-xl text-xs text-success text-center">
                Success! Price alert configured.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Lifecycle & Generation Roadmap widget */}
      <section className="p-6 rounded-2xl glass-panel space-y-6">
        <div className="flex items-center gap-2 border-b border-card-border/50 pb-4">
          <Calendar className="h-5 w-5 text-primary" />
          <div>
            <h3 className="text-base font-bold text-white">Product Lifecycle Intel</h3>
            <p className="text-xs text-muted">Estimated refresh schedules & generation roadmap</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Release Date</span>
            <span className="text-sm font-semibold text-white">{product.lifecycle.releaseDate}</span>
            <span className="text-xs text-muted block">({product.lifecycle.ageDays} days on market)</span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Expected Successor Launch</span>
            <span className="text-sm font-semibold text-white">{product.lifecycle.expectedReplacement}</span>
            <span className="text-xs text-muted block">Roadmap phase: {product.lifecycle.status}</span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Architecture Generation Roadmap</span>
            <div className="flex items-center gap-2 mt-1">
              {product.lifecycle.generationRoadmap.map((gen: string, idx: number) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <ChevronRight className="h-3 w-3 text-muted" />}
                  <span className="px-2.5 py-1 bg-card border border-card-border rounded-lg text-xs font-medium text-white">
                    {gen}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
