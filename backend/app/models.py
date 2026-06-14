from datetime import datetime, date
from typing import List, Optional
from uuid import UUID, uuid4
from sqlmodel import SQLModel, Field, Relationship

# 1. User Model
class User(SQLModel, table=True):
    __tablename__ = "users"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    email: str = Field(index=True, unique=True, nullable=False)
    hashed_password: str = Field(nullable=False)
    full_name: Optional[str] = None
    tier: str = Field(default="free") # 'free', 'pro', 'enterprise'
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# 2. Product Model
class Product(SQLModel, table=True):
    __tablename__ = "products"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    name: str = Field(nullable=False)
    slug: str = Field(unique=True, index=True, nullable=False)
    category: str = Field(nullable=False) # 'gpu', 'cpu', 'laptop'
    brand: str = Field(nullable=False)
    description: Optional[str] = None
    image_url: Optional[str] = None
    sku: Optional[str] = None
    lowest_price_90d: Optional[float] = None
    highest_price_90d: Optional[float] = None
    average_price_90d: Optional[float] = None
    lowest_price_seller: Optional[str] = None
    lowest_price_link: Optional[str] = None
    economic_impact: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    prices: List["ProductPrice"] = Relationship(back_populates="product", cascade_delete=True)
    forecasts: List["Forecast"] = Relationship(back_populates="product", cascade_delete=True)
    recommendations: List["Recommendation"] = Relationship(back_populates="product", cascade_delete=True)

# 3. Product Prices Model
class ProductPrice(SQLModel, table=True):
    __tablename__ = "product_prices"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    product_id: UUID = Field(foreign_key="products.id", index=True, nullable=False)
    price: float = Field(nullable=False)
    currency: str = Field(default="IDR")
    source_url: Optional[str] = None
    recorded_at: datetime = Field(default_factory=datetime.utcnow)

    product: Product = Relationship(back_populates="prices")

# 4. News Model
class News(SQLModel, table=True):
    __tablename__ = "news"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    title: str = Field(nullable=False)
    source: str = Field(nullable=False)
    url: str = Field(unique=True, nullable=False)
    summary: Optional[str] = None
    published_at: datetime = Field(nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)

# 5. News Sentiment Model
class NewsSentiment(SQLModel, table=True):
    __tablename__ = "news_sentiment"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    news_id: UUID = Field(foreign_key="news.id", index=True, nullable=False)
    product_id: Optional[UUID] = Field(foreign_key="products.id", index=True)
    sentiment_score: float = Field(nullable=False) # -1.0 to 1.0
    impact_score: float = Field(nullable=False) # 0.0 to 1.0
    analysis_reasoning: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

# 6. Community Posts Model
class CommunityPost(SQLModel, table=True):
    __tablename__ = "community_posts"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    product_id: UUID = Field(foreign_key="products.id", index=True, nullable=False)
    platform: str = Field(nullable=False) # 'Reddit', 'Discord', 'Forums'
    post_id: Optional[str] = None
    title: Optional[str] = None
    content: Optional[str] = None
    sentiment_score: float = Field(nullable=False)
    upvotes: int = Field(default=0)
    comments_count: int = Field(default=0)
    posted_at: datetime = Field(nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)

# 7. Product Lifecycle Model
class ProductLifecycle(SQLModel, table=True):
    __tablename__ = "product_lifecycle"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    product_id: UUID = Field(foreign_key="products.id", index=True, nullable=False)
    release_date: date = Field(nullable=False)
    expected_replacement_date: Optional[date] = None
    generation_name: Optional[str] = None
    roadmap_phase: str = Field(default="Active") # 'Active', 'Discontinued', 'Rumored'
    successor_name: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# 8. Forecasts Model
class Forecast(SQLModel, table=True):
    __tablename__ = "forecasts"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    product_id: UUID = Field(foreign_key="products.id", index=True, nullable=False)
    forecast_date: date = Field(nullable=False)
    predicted_price: float = Field(nullable=False)
    confidence_lower: float = Field(nullable=False)
    confidence_upper: float = Field(nullable=False)
    forecast_horizon_days: int = Field(nullable=False) # 7, 30, 90
    created_at: datetime = Field(default_factory=datetime.utcnow)

    product: Product = Relationship(back_populates="forecasts")

# 9. Recommendations Model
class Recommendation(SQLModel, table=True):
    __tablename__ = "recommendations"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    product_id: UUID = Field(foreign_key="products.id", index=True, nullable=False)
    decision: str = Field(nullable=False) # 'BUY', 'WAIT', 'AVOID'
    confidence_percentage: float = Field(nullable=False)
    reasoning_summary: str = Field(nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    product: Product = Relationship(back_populates="recommendations")

# 10. Alerts Model
class Alert(SQLModel, table=True):
    __tablename__ = "alerts"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: UUID = Field(foreign_key="users.id", index=True, nullable=False)
    product_id: UUID = Field(foreign_key="products.id", index=True, nullable=False)
    target_price: float = Field(nullable=False)
    comparison_operator: str = Field(default="<")
    channels: str = Field(nullable=False) # Comma separated e.g. "email,telegram"
    is_active: bool = Field(default=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# 11. Notifications Model
class Notification(SQLModel, table=True):
    __tablename__ = "notifications"
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    alert_id: UUID = Field(foreign_key="alerts.id", index=True, nullable=False)
    sent_via: str = Field(nullable=False)
    message: str = Field(nullable=False)
    sent_at: datetime = Field(default_factory=datetime.utcnow)
