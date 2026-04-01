from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from models.database import get_session
from models.product import Product
from services.gemini_service import validate_image
from typing import Optional
from pydantic import BaseModel

router = APIRouter(prefix="/products", tags=["products"])


class ProductCreate(BaseModel):
    title: str
    description: Optional[str] = None
    price: float
    unit: str = "kg"
    image_url: str
    lat: float
    lng: float
    farmer_id: str
    farmer_name: str


@router.get("/")
async def list_products(session: Session = Depends(get_session)):
    products = session.exec(select(Product).order_by(Product.id.desc())).all()
    return products


@router.post("/")
async def create_product(data: ProductCreate, session: Session = Depends(get_session)):
    ai_result = await validate_image(data.image_url)
    product = Product(
        title=data.title,
        description=data.description,
        price=data.price,
        unit=data.unit,
        image_url=data.image_url,
        lat=data.lat,
        lng=data.lng,
        ai_badge=ai_result.get("status", "PASS"),
        ai_comment=ai_result.get("comment", ""),
        farmer_id=data.farmer_id,
        farmer_name=data.farmer_name,
    )
    session.add(product)
    session.commit()
    session.refresh(product)
    return product


@router.get("/{product_id}")
async def get_product(product_id: int, session: Session = Depends(get_session)):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Không tìm thấy sản phẩm")
    return product
