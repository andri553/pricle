# Product Requirement Document (PRD) - PriceOracle AI

## 1. Executive Summary
PriceOracle AI is a SaaS platform designed to help consumers and professionals determine the best time to purchase tech hardware (specifically GPUs, CPUs, and Laptops for the MVP) by leveraging AI-driven price forecasting, market sentiment analysis, product lifecycle tracking, and global supply chain data. The platform aims to resolve the consumer dilemma of "Should I buy now or wait?" by providing action-oriented recommendations: **BUY**, **WAIT**, or **AVOID**, backed by transparency and data.

---

## 2. Target Audience & Niche (MVP Focus)
While the long-term goal covers plane tickets, smartphones, and household electronics, the **MVP will focus exclusively on Tech Hardware: GPUs, CPUs, and Laptops**.
*   **Target Users:**
    *   **PC Builders & Gamers:** Individuals looking to optimize their budget for high-performance parts.
    *   **Tech Professionals & Creators:** Freelancers and agencies who need to upgrade workstations (laptops/desktops) cost-effectively.
    *   **Retailers & Resellers:** Small-scale merchants looking to track market trends and stock up at local minimum prices.

---

## 3. Key Features

### 3.1. Landing Page (Dashboard & Search)
*   **Hero Section:** Visually stunning introduction with a search bar allowing users to find specific hardware (e.g., "RTX 5070", "Ryzen 9 9900X").
*   **Trending Products:** Carousel or grid of highly searched hardware showing their current recommendation status (Buy/Wait).
*   **Recent Price Drops:** Real-time updates of tracked items showing significant discount rates.
*   **AI Insights Summary:** Brief market bulletins (e.g., "Memory prices projected to rise in Q3 due to fab shortages").
*   **Call-To-Action (CTA):** Encouragement to sign up for premium alerts.

### 3.2. Product Analysis Page (e.g., `/product/rtx-5070`)
*   **Price Section:**
    *   Current Price, 90-day Lowest, 90-day Highest, and Historical Average.
    *   Interactive historical price chart (with zoom and pan).
*   **AI Recommendation:**
    *   Bold Badge: **BUY** (Green), **WAIT** (Yellow), **AVOID** (Red).
    *   Confidence Score (0-100%).
*   **Forecasting Section:**
    *   7-day, 30-day, and 90-day price trends (visualized as a dashed line extending from the historical chart).
*   **Explainability Card:**
    *   Detailed explanation of the recommendation (e.g., "Release of new RTX 5080 is driving down 5070 prices; supply is stable; local currency is strong").
*   **Lifecycle Widget:**
    *   Days since release, expected replacement timeframe, and generation roadmap.

### 3.3. Market, News, and Community Intelligence Pages
*   **News Intelligence:** Fetches and crawls major technology outlets (Reuters, Bloomberg, CNBC, AnandTech, Tom's Hardware). Provides **Sentiment Score** (Negative/Neutral/Positive) and **Impact Score** (Low/Medium/High) for specific components.
*   **Community Intelligence:** Summarizes sentiment and trends from Reddit (`r/buildapc`, `r/nvidia`, `r/amd`), tech forums, and Discord channels. Displays a **Product Hype Score** and **Supply Concern Score**.
*   **Market Intelligence:** Macro-economic trackers for semiconductor trends, RAM/NAND wafer pricing, and logistics events impacting supply chain health.

### 3.4. Intelligent Alerts System
*   Users can set custom alerts (e.g., "Notify me when RTX 5070 drops below Rp 9.500.000").
*   **Channels:** Email, Telegram, and Discord integration.

---

## 4. Monetization & Subscription Tiers
*   **Free Tier:**
    *   Track up to 10 products.
    *   Access to historical prices & basic 7-day forecast.
    *   Standard email alerts (max 2 alerts).
*   **Pro Tier ($9/month or Rp 149,000/month):**
    *   Unlimited product tracking.
    *   Advanced 30-day and 90-day forecasts.
    *   Instant alerts (Email, Telegram, Discord).
    *   Full Explainability details & Sentiment dashboards.
*   **Enterprise Tier (Custom Pricing):**
    *   REST API access for pricing feeds.
    *   Global supply chain risk analytics.
    *   Commercial usage rights.

---

## 5. Non-Functional Requirements (NFRs)
*   **Performance:** Landing page should load in under 1.5 seconds (LCP < 2.5s).
*   **Security:** JWT-based authentication, password hashing, and encrypted API endpoints. Rate limiting on public searches to prevent scraping.
*   **Scalability:** Python backend should handle background scraping and model training asynchronously using Celery & Redis.
*   **Design Language:** Apple-like minimalism combined with Vercel/Linear dark aesthetics (dark slate background, thin borders, glassmorphic cards, smooth page transitions).
