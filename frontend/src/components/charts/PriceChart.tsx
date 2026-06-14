"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";
import type { PriceHistory } from "../../lib/mockData";

interface PriceChartProps {
  data: PriceHistory[];
}

export default function PriceChart({ data }: PriceChartProps) {
  // Formatter for Y-Axis and Tooltip
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(value);
  };

  // Custom Tooltip component
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload as PriceHistory;
      return (
        <div className="p-3 bg-card border border-card-border rounded-xl shadow-xl text-xs space-y-1">
          <p className="text-muted font-medium">{point.date}</p>
          <p className={`font-bold text-sm ${point.isForecast ? "text-purple-400" : "text-primary"}`}>
            {formatCurrency(point.price)}
          </p>
          {point.isForecast && (
            <span className="inline-block px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 font-semibold text-[10px]">
              AI Forecast
            </span>
          )}
        </div>
      );
    }
    return null;
  };

  if (!data || data.length === 0) {
    return (
      <div className="h-[350px] w-full bg-card/45 border border-card-border rounded-2xl p-4 flex items-center justify-center">
        <p className="text-muted text-sm">No price history data available</p>
      </div>
    );
  }

  return (
    <div className="h-[350px] w-full bg-card/45 border border-card-border rounded-2xl p-4" style={{ minWidth: 0 }}>
      <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="#9ca3af" 
            fontSize={10}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
            domain={["auto", "auto"]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#3b82f6"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorPrice)"
            connectNulls
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
