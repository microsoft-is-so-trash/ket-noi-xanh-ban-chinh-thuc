from __future__ import annotations
from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime


class Product(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    title: str
    description: str | None = None
    price: float
    unit: str = "kg"
    image_url: str
    lat: float
    lng: float
    ai_badge: str | None = "PENDING"
    ai_comment: str | None = None
    farmer_id: str = "demo_farmer"
    farmer_name: str = "Nông dân"
    created_at: datetime = Field(default_factory=datetime.utcnow)
