"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Newspaper, Activity, TrendingUp, AlertCircle, ArrowUpRight, RefreshCw, Loader2, Wifi, WifiOff } from "lucide-react";
import type { NewsIntel } from "../../lib/mockData";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function NewsIntelligencePage() {
  const [news, setNews] = useState<NewsIntel[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [lastFetch, setLastFetch] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`${API_BASE}/api/news`, { 
        signal: AbortSignal.timeout(15000) 
      });
      if (!resp.ok) throw new Error(`API returned ${resp.status}`);
      const data = await resp.json();
      if (data && data.length > 0) {
        // Map backend format to our NewsIntel interface
        const mapped: NewsIntel[] = data.map((item: any) => ({
          id: item.id || `news-${Math.random()}`,
          title: item.title || "Untitled",
          source: item.source || "Unknown",
          url: item.url || "#",
          published_at: item.published_at || item.publishedAt || "",
          sentiment: item.sentiment || "Neutral",
          sentimentScore: item.sentimentScore || 0,
          impact: item.impact || "Medium",
          affectedProducts: item.affectedProducts || [],
        }));
        setNews(mapped);
        setIsLive(true);
        setLastFetch(new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }));
      } else {
        // No data from API
        setNews([]);
        setIsLive(false);
      }
    } catch (err: any) {
      console.warn("Failed to fetch live news:", err.message);
      setNews([]);
      setIsLive(false);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate sentiment stats
  const positiveCount = news.filter(n => n.sentimentScore > 0).length;
  const negativeCount = news.filter(n => n.sentimentScore < 0).length;
  const totalCount = news.length || 1;
  const bullishPct = Math.round((positiveCount / totalCount) * 100);
  const bearishPct = 100 - bullishPct;

  return (
    <div className="space-y-8 pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Pricle Intelligence</span>
          <h1 className="text-3xl font-extrabold text-white mt-1">News Intelligence Feed</h1>
          <p className="text-sm text-muted mt-2">
            Real-time technology publications parsed for market sentiment and purchasing impact.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Live indicator */}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
            isLive 
              ? "bg-success/10 text-success border-success/30" 
              : "bg-warning/10 text-warning border-warning/30"
          }`}>
            {isLive ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
            {isLive ? "LIVE" : "OFFLINE (Mock)"}
          </div>
          {lastFetch && (
            <span className="text-[10px] text-muted">Updated {lastFetch}</span>
          )}
          <button 
            onClick={fetchNews}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-card-border text-xs font-semibold text-white hover:border-primary/50 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
            Refresh
          </button>
        </div>
      </div>

      {/* Loading state */}
      {loading && news.length === 0 && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center space-y-3">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
            <p className="text-sm text-muted">Fetching real-time news...</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Main News Stream */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-card-border pb-4">
            <h2 className="text-lg font-bold">Latest Publications</h2>
            <span className="text-xs text-muted">Showing {news.length} {isLive ? "live" : "cached"} updates</span>
          </div>

          <div className="space-y-6">
            {news.map((item) => {
              const scoreColor = item.sentimentScore > 0 ? "text-success bg-success/10 border-success/20" : 
                                 item.sentimentScore < 0 ? "text-danger bg-danger/10 border-danger/20" : 
                                 "text-muted bg-card border-card-border";
              
              const impactColor = item.impact === "High" ? "bg-danger text-white" :
                                  item.impact === "Medium" ? "bg-warning text-black" :
                                  "bg-muted text-foreground";

              // Format published date
              let publishedDisplay = "";
              if (item.published_at) {
                try {
                  const date = new Date(item.published_at);
                  const now = new Date();
                  const diffMs = now.getTime() - date.getTime();
                  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                  const diffDays = Math.floor(diffHours / 24);
                  if (diffHours < 1) publishedDisplay = "Just now";
                  else if (diffHours < 24) publishedDisplay = `${diffHours}h ago`;
                  else if (diffDays < 7) publishedDisplay = `${diffDays}d ago`;
                  else publishedDisplay = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                } catch {
                  publishedDisplay = "";
                }
              }

              return (
                <div 
                  key={item.id} 
                  className="p-5 rounded-2xl glass-panel hover:border-card-border/50 transition-colors space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-primary">{item.source}</span>
                      {publishedDisplay && (
                        <span className="text-[10px] text-muted">• {publishedDisplay}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${scoreColor}`}>
                        Sentiment: {(item.sentimentScore * 100).toFixed(0)}%
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${impactColor}`}>
                        {item.impact} Impact
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <div className="border-t border-card-border/50 pt-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-muted uppercase font-bold mr-1.5">Affected:</span>
                      {item.affectedProducts.map((p) => (
                        <span key={p} className="px-2 py-0.5 bg-card border border-card-border rounded text-[10px] font-medium text-white">
                          {p}
                        </span>
                      ))}
                    </div>

                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      View Source <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: News Metrics summary */}
        <div className="space-y-6">
          
          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Activity className="h-4.5 w-4.5 text-primary" /> Sentiment Analysis
            </h3>
            
            <div className="space-y-3.5">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-muted">Bullish signals</span>
                  <span className="text-success">{bullishPct}%</span>
                </div>
                <div className="w-full bg-card border border-card-border rounded-full h-2">
                  <div className="bg-success h-2 rounded-full transition-all duration-500" style={{ width: `${bullishPct}%` }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-muted">Bearish signals</span>
                  <span className="text-danger">{bearishPct}%</span>
                </div>
                <div className="w-full bg-card border border-card-border rounded-full h-2">
                  <div className="bg-danger h-2 rounded-full transition-all duration-500" style={{ width: `${bearishPct}%` }} />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-muted leading-relaxed">
              {bullishPct >= 50 
                ? "Bullish indicators suggest favorable market conditions for consumers. Consider purchasing during current pricing windows."
                : "Bearish indicators suggest rising costs and supply pressures. Monitor pricing closely before committing to purchases."
              }
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <AlertCircle className="h-4.5 w-4.5 text-warning" /> Feed Status
            </h3>
            <div className={`p-3 rounded-xl space-y-1.5 ${
              isLive 
                ? "bg-success/10 border border-success/30" 
                : "bg-warning/10 border border-warning/30"
            }`}>
              <h4 className={`text-xs font-bold ${isLive ? "text-success" : "text-warning"}`}>
                {isLive ? "✓ Live Feed Active" : "⚠ Using Cached Data"}
              </h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {isLive 
                  ? "News is being fetched from real-time sources. Auto-refreshes every 5 minutes."
                  : error 
                    ? `Could not reach news API: ${error}. Displaying cached intelligence data.`
                    : "Backend API not available. Displaying cached mock intelligence data."
                }
              </p>
            </div>
            {!isLive && (
              <button 
                onClick={fetchNews}
                className="w-full py-2 rounded-lg bg-primary/20 border border-primary/30 text-xs font-bold text-primary hover:bg-primary/30 transition-colors"
              >
                Retry Live Connection
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
