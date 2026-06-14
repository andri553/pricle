import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Link from "next/link";
import { Bell, Shield, ArrowRight, Menu } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pricle AI | Real-Time Hardware Price Forecasting & Market Intelligence",
  description: "Make smarter tech purchases. Pricle AI analyzes historical prices, market sentiment, global supply chain events, and product lifecycles to predict GPU, CPU, and laptop prices.",
  keywords: "price forecasting, GPU price tracker, CPU price prediction, laptop price trends, semiconductor supply chain, tech market sentiment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-white">
        <Providers>
          {/* Header */}
          <header className="sticky top-0 z-50 w-full border-b border-card-border bg-[#030712]/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight hover:opacity-90 transition-opacity">
                  <img src="/logo.png" alt="Pricle Logo" className="h-10 w-10 object-contain rounded-xl border border-primary/20 shadow-md shadow-primary/10" />
                  <span className="bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
                    Pricle
                  </span>
                </Link>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted hover:text-foreground">
                  <Link href="/#products" className="hover:text-white transition-colors">Products</Link>
                  <Link href="/news" className="hover:text-white transition-colors">News Intel</Link>
                  <Link href="/community" className="hover:text-white transition-colors">Community Intel</Link>
                  <Link href="/market" className="hover:text-white transition-colors">Market Intel</Link>
                  <Link href="/lifecycle" className="hover:text-white transition-colors">Lifecycle</Link>
                  <Link href="/alerts" className="hover:text-white transition-colors">Alerts</Link>
                  <Link href="/wrapped" className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-primary">
                    Wrapped
                  </Link>
                </nav>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4">
                <Link
                  href="/alerts"
                  className="relative p-2 text-muted hover:text-white transition-colors"
                  aria-label="View Alerts"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary animate-pulse" />
                </Link>
                <Link
                  href="/#pricing"
                  className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-primary to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-xl transition-all shadow-md hover:scale-[1.02]"
                >
                  Upgrade to Pro
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <button className="md:hidden p-2 text-muted hover:text-white" aria-label="Toggle Menu">
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="w-full border-t border-card-border bg-[#030712] py-8 text-center text-xs text-muted">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>Pricle AI &copy; 2026. All rights reserved. Data updated hourly.</span>
              </div>
              <div className="flex items-center gap-6">
                <Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link>
                <Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
