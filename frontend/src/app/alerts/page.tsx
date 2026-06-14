"use client";

import React, { useState } from "react";
import { Bell, ShieldCheck, Mail, Send, Radio, Trash2 } from "lucide-react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([
    {
      id: "alert-1",
      productName: "NVIDIA GeForce RTX 5070 12GB",
      targetPrice: 9500000,
      channels: ["email", "telegram"],
      isActive: true
    },
    {
      id: "alert-2",
      productName: "AMD Ryzen 7 9800X3D 8-Core",
      targetPrice: 8000000,
      channels: ["email"],
      isActive: true
    }
  ]);

  const [notificationHistory] = useState([
    {
      id: "notif-1",
      productName: "NVIDIA GeForce RTX 5070 12GB",
      message: "Price dropped by 4% to Rp 9.800.000",
      sentVia: "email",
      date: "2026-06-08 07:12"
    },
    {
      id: "notif-2",
      productName: "Apple MacBook Pro 14\" M4",
      message: "Target match: Discount promo hit Rp 24.500.000",
      sentVia: "telegram",
      date: "2026-06-07 19:40"
    }
  ]);

  const [telegramChatId, setTelegramChatId] = useState("");
  const [discordWebhookUrl, setDiscordWebhookUrl] = useState("");

  const handleToggleAlert = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Page Title */}
      <div>
        <span className="text-xs font-bold text-primary tracking-widest uppercase">User Control Dashboard</span>
        <h1 className="text-3xl font-extrabold text-white mt-1">Smart Alerts Dashboard</h1>
        <p className="text-sm text-muted mt-2">
          Configure notifications for price decreases, target margins, and channel endpoints.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns: Tracked Alerts & History */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Alerts */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold border-b border-card-border pb-2">Active Tracked Hardware</h2>
            {alerts.length > 0 ? (
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="p-5 rounded-2xl glass-panel flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white">{alert.productName}</h3>
                      <p className="text-xs text-muted">
                        Alert target: <span className="text-success font-semibold">{formatCurrency(alert.targetPrice)}</span>
                      </p>
                      <div className="flex gap-2.5 mt-2">
                        {alert.channels.map(ch => (
                          <span key={ch} className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[9px] font-bold text-primary uppercase">
                            {ch}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start border-t border-card-border/50 sm:border-0 pt-3 sm:pt-0">
                      <button 
                        onClick={() => handleToggleAlert(alert.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                          alert.isActive 
                            ? "bg-success/15 border-success/30 text-success" 
                            : "bg-card border-card-border text-muted"
                        }`}
                      >
                        {alert.isActive ? "Active" : "Paused"}
                      </button>
                      <button 
                        onClick={() => handleDeleteAlert(alert.id)}
                        className="p-2 bg-danger/10 hover:bg-danger/25 text-danger border border-danger/25 rounded-lg transition-colors"
                        aria-label="Delete Alert"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center rounded-2xl glass-panel">
                <p className="text-muted text-xs">No active price trackers. Add trackers from product detail pages.</p>
              </div>
            )}
          </div>

          {/* Triggered Alert History Logs */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold border-b border-card-border pb-2">Triggered Alert History</h2>
            <div className="space-y-3">
              {notificationHistory.map((notif) => (
                <div key={notif.id} className="p-4 rounded-xl border border-card-border/60 bg-card/15 flex items-start gap-3.5">
                  <div className="h-8 w-8 rounded-lg bg-success/10 border border-success/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bell className="h-4.5 w-4.5 text-success" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{notif.productName}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{notif.message}</p>
                    <div className="flex items-center gap-3 text-[10px] text-muted mt-2">
                      <span>Via: <strong className="text-white uppercase">{notif.sentVia}</strong></span>
                      <span>&bull;</span>
                      <span>{notif.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Webhook config endpoints */}
        <div className="space-y-6">
          
          <div className="p-6 rounded-2xl glass-panel space-y-5">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Radio className="h-4.5 w-4.5 text-primary" /> Webhook Configurations
              </h3>
              <p className="text-xs text-muted mt-1">
                Configure your channels to enable instant notifications.
              </p>
            </div>

            {/* Telegram config */}
            <div className="space-y-2 border-b border-card-border/60 pb-4">
              <label className="text-[10px] font-bold text-muted block">TELEGRAM BOT CHAT ID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 192837465"
                  className="flex-grow bg-card border border-card-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-primary"
                  value={telegramChatId}
                  onChange={(e) => setTelegramChatId(e.target.value)}
                />
                <button 
                  className="px-3 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-colors"
                  onClick={() => alert("Test telegram payload sent")}
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Discord config */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted block">DISCORD WEBHOOK URL</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="https://discord.com/api/webhooks/..."
                  className="flex-grow bg-card border border-card-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-primary"
                  value={discordWebhookUrl}
                  onChange={(e) => setDiscordWebhookUrl(e.target.value)}
                />
                <button 
                  className="px-3 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-colors"
                  onClick={() => alert("Test discord payload sent")}
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

          <div className="p-5 rounded-2xl glass-panel space-y-3.5">
            <h3 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
              <ShieldCheck className="h-4.5 w-4.5 text-primary" /> Delivery Security
            </h3>
            <p className="text-[11px] text-muted leading-relaxed">
              Pricle AI encrypts webhook links in PostgreSQL. Rate-limit triggers ensure notifications do not overload chat integrations.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
