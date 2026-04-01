import asyncio
import json
from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from sqlmodel import Session, select

from models.database import get_session
from models.order import Order

router = APIRouter(prefix="/orders", tags=["orders"])

# In-memory SSE subscriber queues
_subscribers: List[asyncio.Queue] = []


class OrderCreate(BaseModel):
    product_id: int
    product_title: str
    buyer_id: str
    buyer_name: str
    farmer_id: str = "demo_farmer"
    quantity: float = 1.0
    total_price: float


@router.get("/")
async def list_orders(
    buyer_id: str = None,
    farmer_id: str = None,
    session: Session = Depends(get_session),
):
    orders = session.exec(select(Order).order_by(Order.id.desc())).all()
    if buyer_id:
        orders = [o for o in orders if o.buyer_id == buyer_id]
    if farmer_id:
        orders = [o for o in orders if o.farmer_id == farmer_id]
    return orders


@router.post("/")
async def create_order(data: OrderCreate, session: Session = Depends(get_session)):
    order = Order(
        product_id=data.product_id,
        product_title=data.product_title,
        buyer_id=data.buyer_id,
        buyer_name=data.buyer_name,
        farmer_id=data.farmer_id,
        quantity=data.quantity,
        total_price=data.total_price,
    )
    session.add(order)
    session.commit()
    session.refresh(order)

    # Broadcast SSE event to all farmer subscribers
    event = {
        "type": "new_order",
        "product_title": data.product_title,
        "buyer_name": data.buyer_name,
        "quantity": data.quantity,
        "total_price": data.total_price,
        "timestamp": datetime.utcnow().isoformat(),
    }
    for q in list(_subscribers):
        try:
            q.put_nowait(event)
        except asyncio.QueueFull:
            pass

    return order


@router.get("/stream")
async def order_stream():
    queue: asyncio.Queue = asyncio.Queue(maxsize=50)
    _subscribers.append(queue)

    async def event_generator():
        try:
            yield 'data: {"type":"connected"}\n\n'
            while True:
                try:
                    event = await asyncio.wait_for(queue.get(), timeout=25)
                    yield f"data: {json.dumps(event, ensure_ascii=False)}\n\n"
                except asyncio.TimeoutError:
                    yield 'data: {"type":"ping"}\n\n'
        finally:
            if queue in _subscribers:
                _subscribers.remove(queue)

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
