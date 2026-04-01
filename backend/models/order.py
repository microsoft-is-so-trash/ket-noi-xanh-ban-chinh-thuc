from __future__ import annotations
from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime


class Order(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    product_id: int = 0
    product_title: str
    buyer_id: str
    buyer_name: str
    farmer_id: str = "demo_farmer"
    quantity: float = 1.0
    total_price: float
    status: str = "pending"
    created_at: datetime = Field(default_factory=datetime.utcnow)
