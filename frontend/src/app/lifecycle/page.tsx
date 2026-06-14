"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Layers, Clock, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";

export default function ProductLifecyclePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <h2 className="text-lg font-bold text-white">Loading lifecycle data...</h2>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-primary tracking-widest uppercase">Pricle Intel</span>
        <h1 className="text-3xl font-extrabold text-white mt-1">Product Lifecycle Roadmap</h1>
        <p className="text-sm text-muted mt-2">
          Tracking product age, obsolescence risk, and replacement dates to ensure your purchases remain relevant.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-card-border pb-4">
          <h2 className="text-lg font-bold">Hardware Release Timelines</h2>
          <span className="text-xs text-muted">Updated daily against brand product maps</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.filter((p: any) => p.lifecycle).map((product: any) => {
            const ageDays = product.lifecycle.ageDays;
            // Obsolescence color warning
            const obsolescenceColor = ageDays > 1000 ? "text-danger bg-danger/10 border-danger/20" :
                                      ageDays > 500 ? "text-warning bg-warning/10 border-warning/20" :
                                      "text-success bg-success/10 border-success/20";
            
            return (
              <div 
                key={product.id}
                className="p-6 rounded-2xl glass-panel hover:bg-card/50 transition-colors flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold text-primary">{product.brand}</span>
                      <h3 className="text-base font-bold text-white mt-0.5">{product.name}</h3>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${obsolescenceColor}`}>
                      {ageDays} Days Old
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-card-border/50">
                    <div className="space-y-1">
                      <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Launch Date</span>
                      <span className="text-xs font-medium text-white flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-primary" /> {product.lifecycle.releaseDate}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Next Refresh</span>
                      <span className="text-xs font-medium text-white flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-primary" /> {product.lifecycle.expectedReplacement}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-card-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Layers className="h-4 w-4 text-primary" />
                    <span className="text-[10px] font-bold text-muted uppercase">Roadmap:</span>
                    <span className="text-xs font-medium text-white ml-1">
                      {product.lifecycle.generationRoadmap.join(" → ")}
                    </span>
                  </div>

                  <Link 
                    href={`/product/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    View Analytics <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Warning Box */}
      <div className="p-5 rounded-2xl border border-danger/30 bg-danger/10 flex items-center gap-4">
        <ShieldCheck className="h-8 w-8 text-danger flex-shrink-0" />
        <div>
          <h4 className="text-sm font-bold text-white">Obsolescence Alert: AMD RDNA3 (7900 XTX)</h4>
          <p className="text-xs text-muted">
            RDNA3 architectures are reaching end-of-life status. RDNA4 drops in Q3 2026. Delay purchasing current generation premium hardware to avoid immediate deprecation.
          </p>
        </div>
      </div>

    </div>
  );
}
