# System Architecture & Database Schema - PriceOracle AI

## 1. System Architecture
The platform is designed as a split-architecture system with a decoupled Next.js frontend and a FastAPI (Python) backend. Python is selected for the backend to leverage its rich ecosystem of data analysis, scraping, and AI forecasting libraries (such as Pandas, NumPy, Scikit-Learn, and statsmodels/Prophet).

```mermaid
graph TD
    User[Web Client / Mobile] <-->|HTTPS / WSS| Frontend[Next.js + TypeScript]
    Frontend <-->|REST API / JWT| Backend[FastAPI Backend]
    
    Backend -->|Cache / Session| Redis[(Redis)]
    Backend -->|Read/Write| Postgres[(PostgreSQL Database)]
    
    Celery[Celery Worker] -->|Background Tasks| Redis
    Celery -->|Read/Write| Postgres
    Celery -->|Scraping| Web[Web / Tech Sites / Reddit APIs]
    Celery -->|Inference| AI[AI & Forecasting Models]
```

*   **Frontend (Next.js):** Served with Tailwind CSS and ShadCN UI. Interacts with the backend via REST endpoints and maintains authentication state using JWTs stored securely.
*   **Backend (FastAPI):** Exposes high-performance REST APIs. Uses SQLAlchemy/SQLModel for database ORM.
*   **Task Queue (Celery + Redis):** Handles long-running jobs such as daily scraping of e-commerce prices, Reddit feed gathering, sentiment analysis processing, and re-running forecasting models.
*   **Database (PostgreSQL):** Relational store containing tables for users, products, price histories, forecasts, sentiment data, and user alerts.

---

## 2. Database Schema
Below is the PostgreSQL schema containing all required tables. All primary keys are UUIDs for enhanced security and decentralization.

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    tier VARCHAR(20) DEFAULT 'free', -- 'free', 'pro', 'enterprise'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products Table
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'gpu', 'cpu', 'laptop'
    brand VARCHAR(100) NOT NULL, -- 'Nvidia', 'AMD', 'Intel', 'ASUS', etc.
    description TEXT,
    image_url VARCHAR(500),
    sku VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Product Prices Table (Historical Prices)
CREATE TABLE product_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    price NUMERIC(15, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'IDR',
    source_url VARCHAR(500), -- E-commerce link where price was fetched
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for speedy queries on historical prices
CREATE INDEX idx_prices_product_date ON product_prices(product_id, recorded_at DESC);

-- 4. News Table
CREATE TABLE news (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(500) NOT NULL,
    source VARCHAR(100) NOT NULL, -- 'Reuters', 'Bloomberg', 'Tom's Hardware', etc.
    url VARCHAR(500) UNIQUE NOT NULL,
    summary TEXT,
    published_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. News Sentiment Table
CREATE TABLE news_sentiment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    news_id UUID REFERENCES news(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    sentiment_score NUMERIC(3, 2) NOT NULL, -- -1.0 (very negative) to 1.0 (very positive)
    impact_score NUMERIC(3, 2) NOT NULL, -- 0.0 (no impact) to 1.0 (critical impact)
    analysis_reasoning TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Community Posts Table (Reddit, Forums)
CREATE TABLE community_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL, -- 'Reddit', 'Discord', 'Forums'
    post_id VARCHAR(100), -- Platform post ID
    title VARCHAR(500),
    content TEXT,
    sentiment_score NUMERIC(3, 2) NOT NULL,
    upvotes INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    posted_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Product Lifecycle Table
CREATE TABLE product_lifecycle (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    release_date DATE NOT NULL,
    expected_replacement_date DATE,
    generation_name VARCHAR(100), -- e.g. 'Ada Lovelace', 'Zen 5'
    roadmap_phase VARCHAR(50), -- 'Active', 'Discontinued', 'Rumored'
    successor_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Forecasts Table
CREATE TABLE forecasts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    forecast_date DATE NOT NULL,
    predicted_price NUMERIC(15, 2) NOT NULL,
    confidence_lower NUMERIC(15, 2) NOT NULL,
    confidence_upper NUMERIC(15, 2) NOT NULL,
    forecast_horizon_days INTEGER NOT NULL, -- 7, 30, 90
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Recommendations Table
CREATE TABLE recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    decision VARCHAR(10) NOT NULL, -- 'BUY', 'WAIT', 'AVOID'
    confidence_percentage NUMERIC(5, 2) NOT NULL, -- 0.00 to 100.00
    reasoning_summary TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Alerts Table (User price alerts)
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    target_price NUMERIC(15, 2) NOT NULL,
    comparison_operator VARCHAR(2) DEFAULT '<', -- '<', '>', '<='
    channels VARCHAR(50)[] NOT NULL, -- ['email', 'telegram', 'discord']
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. Notifications Table (Alert history)
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    alert_id UUID REFERENCES alerts(id) ON DELETE CASCADE,
    sent_via VARCHAR(20) NOT NULL, -- 'email', 'telegram', 'discord'
    message TEXT NOT NULL,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

## 3. Folder Structure
The codebase uses a clean, maintainable monorepo layout separating the Next.js frontend and the FastAPI backend.

```text
priceoracle-ai/
├── backend/
│   ├── app/
│   │   ├── api/             # API Router, endpoints (auth, products, prices, alerts)
│   │   ├── core/            # Configuration, security, database session setup
│   │   ├── models/          # SQLModel / SQLAlchemy models
│   │   ├── schemas/         # Pydantic validation schemas
│   │   ├── crud/            # Database operations (Create, Read, Update, Delete)
│   │   ├── services/        # AI forecasting, sentiment scoring, scrapers
│   │   │   ├── forecasting.py
│   │   │   ├── sentiment.py
│   │   │   └── scrapers/
│   │   └── worker.py        # Celery task definitions
│   ├── tests/               # Backend test suite
│   ├── requirements.txt     # Python dependencies
│   ├── Dockerfile           # Backend container setup
│   └── main.py              # Application entry point
├── frontend/
│   ├── app/                 # Next.js App Router (pages: dashboard, products, alerts)
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Landing page
│   │   ├── product/
│   │   │   └── [slug]/      # Dynamic product details page
│   │   ├── news/            # News Intelligence page
│   │   ├── community/       # Community Intelligence page
│   │   ├── lifecycle/       # Product Lifecycle page
│   │   ├── market/          # Market Intelligence page
│   │   └── alerts/          # User alerts dashboard page
│   ├── components/          # Reusable UI components (ShadCN + custom)
│   │   ├── ui/              # Primitive elements (button, input, badge, dialog)
│   │   ├── charts/          # Recharts components (PriceChart, ForecastChart)
│   │   └── shared/          # Navbar, Footer, Sidebar
│   ├── hooks/               # Custom TanStack query hooks
│   ├── lib/                 # Utility functions (axios client, formatters)
│   ├── package.json         # Node.js dependencies
│   ├── tailwind.config.js
│   └── tsconfig.json
├── docker-compose.yml       # Production-ready/Local multi-container orchestration
└── README.md
```
