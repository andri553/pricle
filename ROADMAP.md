# Development Roadmap - PriceOracle AI

This roadmap details the phased development of the **PriceOracle AI** SaaS platform, scaling from a solid GPU/CPU/Laptop MVP to a fully featured multi-category enterprise tool.

---

## Phase 1: MVP (Minimum Viable Product)
**Focus:** Core Price Tracking, Basic Predictions & Premium Aesthetics for Tech Hardware (GPU, CPU, Laptops).

*   **Frontend Development:**
    *   Responsive Apple/Vercel-style Dark Mode UI.
    *   Landing page with search, trending cards, and price drop highlights.
    *   Interactive historical charts and forecast indicators (using Recharts).
    *   Detail pages for key items (e.g., RTX 5070, Ryzen 7 9800X3D, MacBook Pro M4).
    *   Status badges (**BUY**, **WAIT**, **AVOID**) with interactive explanation cards.
*   **Backend & Data Layer:**
    *   FastAPI mock scraping APIs feeding historical prices.
    *   Rule-based AI engine using moving averages, news sentiment scores, and lifecycle dates to formulate decisions.
    *   PostgreSQL schema deployment.
    *   Mocked Redis & Celery setup for simulated background updates.
*   **Monetization & Auth:**
    *   JWT registration and login UI.
    *   Mock upgrade page showing Free vs Pro plans.

---

## Phase 2: V1 (Production & Automation)
**Focus:** Live Scraping, True Forecasting Models, Real-time Alerts, and OAuth.

*   **Automation & Scraping:**
    *   Celery cron tasks to scrape live prices daily from APIs/Websites (e.g., major e-commerce platforms, retail API feeds).
    *   Scraping and analyzing real-time tech news from RSS feeds (Reuters, Bloomberg, CNBC, AnandTech) with NLP sentiment analysis (HuggingFace/VADER).
    *   Reddit scraping (`r/buildapc`, `r/nvidia`) to track hype and supply shortages.
*   **AI Forecasting Upgrade:**
    *   Deploy **Facebook Prophet** or **ARIMA** models inside the Celery workers.
    *   Incorporate market trends (e.g., silicon shortages, currency inflation indices) into the model's features.
*   **Alert Notifications:**
    *   Active email dispatching (using SendGrid or SMTP).
    *   Telegram Bot webhook and Discord Webhook integration.
*   **Security & Auth:**
    *   OAuth2 login (Google, GitHub).
    *   Redis rate limiting on search endpoints.
    *   Encrypting sensitive environment configurations.

---

## Phase 3: V2 (Enterprise & Expansion)
**Focus:** Scaled Categories, Developer APIs, and Advanced Analytics.

*   **Category Expansion:**
    *   Expand forecasting algorithms to support **Smartphones** and **Flight Tickets** (handling seasonal adjustments, dynamic airline pricing algorithms).
*   **Developer API & Enterprise Integration:**
    *   Public developer portal with documentation.
    *   API keys management dashboard.
    *   Webhooks for immediate alerts on enterprise systems.
*   **Advanced Analytics Dashboards:**
    *   Interactive supply chain risk matrices.
    *   Global memory/semiconductor pricing index reports.
    *   Machine learning explanations dashboard using SHAP/LIME value visualizations.
*   **Global Multi-currency Support:**
    *   Automatic currency conversions based on live foreign exchange APIs.
