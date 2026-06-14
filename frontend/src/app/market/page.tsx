"use client";

import React from "react";
import { Cpu, DollarSign, Percent, TrendingUp, AlertCircle, ShoppingBag } from "lucide-react";
import { mockMarket } from "../../lib/mockData";

export default function MarketIntelligencePage() {
  return (
    <div className="space-y-8 pb-20">
      
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-primary tracking-widest uppercase">Pricle Intel</span>
        <h1 className="text-3xl font-extrabold text-white mt-1">Market Macro Intelligence</h1>
        <p className="text-sm text-muted mt-2">
          Tracking global semiconductor fabrication capacities, currency ratios, and transport indexes that affect retail hardware costs.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Semiconductor & Memory Trends */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border-b border-card-border pb-4">
            <h2 className="text-lg font-bold">Supply Chain Metrics</h2>
            <p className="text-xs text-muted">Daily analysis of supply nodes and logistics rates</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Semiconductor Fabs */}
            <div className="p-6 rounded-2xl glass-panel space-y-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-primary" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Semiconductor Nodes</h3>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                {mockMarket.semiconductorTrend}
              </p>
              <div className="pt-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-success/10 text-success border border-success/20">
                  TSMC Node Yields: Stable
                </span>
              </div>
            </div>

            {/* Memory Component Supply */}
            <div className="p-6 rounded-2xl glass-panel space-y-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-purple-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Wafer Pricing</h3>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                {mockMarket.memoryTrend}
              </p>
              <div className="pt-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-danger/10 text-danger border border-danger/20">
                  DDR5/GDDR7 Cost: Rising
                </span>
              </div>
            </div>

          </div>

          {/* Supply Chain Risk Index Card */}
          <div className="p-6 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <AlertCircle className="h-4.5 w-4.5 text-warning" /> Global Logistics and Risk Indicators
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-card border border-card-border rounded-xl">
                <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Freight Index</span>
                <span className="text-lg font-bold text-success mt-1 block">-8.2%</span>
              </div>
              <div className="p-4 bg-card border border-card-border rounded-xl">
                <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Fab Supply Risk</span>
                <span className="text-lg font-bold text-warning mt-1 block">MEDIUM</span>
              </div>
              <div className="p-4 bg-card border border-card-border rounded-xl">
                <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Inventory Reserves</span>
                <span className="text-lg font-bold text-success mt-1 block">HIGH</span>
              </div>
            </div>
            <p className="text-[11px] text-muted leading-relaxed">
              Shipment times from major Asian factories have normalized to 18-22 days, preventing major domestic stock deficits.
            </p>
          </div>

        </div>

        {/* Right Column: Currency & Inflation Metrics */}
        <div className="space-y-6">
          
          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <DollarSign className="h-4.5 w-4.5 text-primary" /> Currency Exchange Impact
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              {mockMarket.currencyImpact}
            </p>
            <div className="p-3 bg-card border border-card-border rounded-xl flex items-center justify-between text-xs">
              <span className="font-semibold text-white">USD / IDR</span>
              <span className="text-success font-medium">Rp 15.650 (-0.15%)</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Percent className="h-4.5 w-4.5 text-primary" /> Inflation index
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              {mockMarket.inflationImpact}
            </p>
            <div className="p-3 bg-card border border-card-border rounded-xl flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Component MSRP Index</span>
              <span className="text-success font-medium">2.4% YoY</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
