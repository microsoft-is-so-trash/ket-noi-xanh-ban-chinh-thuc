from __future__ import annotations
from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime


class ChatMessage(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    session_id: str
    role: str  # "user" | "model"
    content: str
    user_role: str = "farmer"  # "farmer" | "buyer"
    created_at: datetime = Field(default_factory=datetime.utcnow)
