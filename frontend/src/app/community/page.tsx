"use client";

import React from "react";
import { MessageSquare, Heart, TrendingUp, AlertTriangle } from "lucide-react";
import { mockCommunity } from "../../lib/mockData";

export default function CommunityIntelligencePage() {
  return (
    <div className="space-y-8 pb-20">
      
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-primary tracking-widest uppercase">Pricle Intelligence</span>
        <h1 className="text-3xl font-extrabold text-white mt-1">Community Sentiment Intel</h1>
        <p className="text-sm text-muted mt-2">
          Tracking tech forums, Reddit communities, and builder discussions to capture product demand levels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Discussions stream */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-card-border pb-4">
            <h2 className="text-lg font-bold">Trending Discussions</h2>
            <span className="text-xs text-muted">Real-time forums scan</span>
          </div>

          <div className="space-y-4">
            {mockCommunity.map((post) => {
              const sentimentLabel = post.sentiment > 0.3 ? "Positive" : post.sentiment < -0.2 ? "Negative" : "Neutral";
              const sentimentColor = post.sentiment > 0.3 ? "text-success" : post.sentiment < -0.2 ? "text-danger" : "text-muted";

              return (
                <div key={post.id} className="p-5 rounded-2xl glass-panel hover:bg-card/50 transition-colors space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/10 text-white">
                      {post.platform}
                    </span>
                    <span className={`text-[10px] font-bold ${sentimentColor}`}>
                      {sentimentLabel.toUpperCase()} SENTIMENT
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                    "{post.title}"
                  </h3>

                  <div className="flex items-center gap-6 text-xs text-muted border-t border-card-border/50 pt-3">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5 text-primary" /> {post.upvotes} Upvotes
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5 text-primary" /> {post.comments} Comments
                    </span>
                    <span className="text-[10px] font-bold text-primary ml-auto">
                      Hype Score: {post.hypeScore}/100
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Gauges & Metrics */}
        <div className="space-y-6">
          
          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <TrendingUp className="h-4.5 w-4.5 text-primary" /> Demand & Hype Index
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-muted">NVIDIA Blackwell series</span>
                  <span className="text-white font-bold">88%</span>
                </div>
                <div className="w-full bg-card border border-card-border rounded-full h-1.5">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: "88%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-muted">AMD Zen 5 series</span>
                  <span className="text-white font-bold">95%</span>
                </div>
                <div className="w-full bg-card border border-card-border rounded-full h-1.5">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: "95%" }} />
                </div>
              </div>
            </div>

            <p className="text-[10px] text-muted leading-relaxed">
              Extremely high hype indexes imply that retailers can sustain higher MSRP rates without discount pressure.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <AlertTriangle className="h-4.5 w-4.5 text-warning" /> Supply Concern Index
            </h3>
            <div className="text-center py-4">
              <span className="text-4xl font-extrabold text-warning">82%</span>
              <p className="text-[10px] text-muted mt-2">High anxiety over local Indonesian retail stocks for Ryzen 9800X3D.</p>
            </div>
            <div className="w-full bg-card border border-card-border rounded-full h-2">
              <div className="bg-warning h-2 rounded-full" style={{ width: "82%" }} />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
