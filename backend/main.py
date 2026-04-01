import os
os.environ["PROTOCOL_BUFFERS_PYTHON_IMPLEMENTATION"] = "python"
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from models.database import create_db_and_tables, get_session
from models.product import Product
from routers import ai, orders, products, weather
from sqlmodel import Session, select


async def seed_demo_data():
    """Seed demo products if DB is empty."""
    from models.database import engine

    with Session(engine) as session:
        existing = session.exec(select(Product)).first()
        if existing:
            return

        demo_products = [
            Product(
                title="Cà phê Robusta Đắk Lắk",
                description="Cà phê Robusta nguyên chất rang xay tươi, hương thơm đậm đà đặc trưng vùng Tây Nguyên. Thu hoạch thủ công, phơi nắng tự nhiên.",
                price=85000,
                unit="kg",
                image_url="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
                lat=12.6667,
                lng=108.0500,
                ai_badge="PASS",
                ai_comment="Cà phê chất lượng cao, màu sắc đẹp, hạt đều ✅",
                farmer_id="farmer_001",
                farmer_name="Ông Nguyễn Văn An",
            ),
            Product(
                title="Hồ tiêu đen Pleiku",
                description="Hồ tiêu đen hữu cơ phơi nắng tự nhiên, không thuốc trừ sâu. Hạt to tròn đều, cay nồng đặc trưng vùng Gia Lai.",
                price=120000,
                unit="kg",
                image_url="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
                lat=13.9834,
                lng=107.9997,
                ai_badge="PASS",
                ai_comment="Hồ tiêu đạt chuẩn xuất khẩu, hạt to đều màu ✅",
                farmer_id="farmer_002",
                farmer_name="Bà Trần Thị Bình",
            ),
            Product(
                title="Bơ Booth Đà Lạt",
                description="Bơ Booth tươi hái ngày, thịt vàng ươm béo ngậy, không hóa chất bảo quản. Vườn bơ 5 năm tuổi tại Đà Lạt.",
                price=45000,
                unit="kg",
                image_url="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&q=80",
                lat=11.9404,
                lng=108.4583,
                ai_badge="PASS",
                ai_comment="Bơ chín đẹp, màu sắc tươi, không dấu hiệu hư ✅",
                farmer_id="farmer_003",
                farmer_name="Chú Lê Văn Cường",
            ),
            Product(
                title="Rau thủy canh Đà Lạt",
                description="Rau xà lách, cải xanh, cần tây trồng thủy canh sạch 100%. Hái tươi theo đơn, không tồn dư hóa chất.",
                price=25000,
                unit="bó",
                image_url="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
                lat=11.9280,
                lng=108.4420,
                ai_badge="PASS",
                ai_comment="Rau xanh tươi mướt, không héo úa, đạt tiêu chuẩn VietGAP ✅",
                farmer_id="farmer_004",
                farmer_name="Cô Phạm Thị Dung",
            ),
            Product(
                title="Dâu tây Đà Lạt cao nguyên",
                description="Dâu tây đỏ mọng, ngọt chua tự nhiên, trồng theo tiêu chuẩn GlobalGAP. Thu hoạch buổi sáng, giao ngay trong ngày.",
                price=95000,
                unit="kg",
                image_url="https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=80",
                lat=11.9550,
                lng=108.4780,
                ai_badge="PASS",
                ai_comment="Dâu tây chín đỏ đẹp, trái đều, không bị dập ✅",
                farmer_id="farmer_005",
                farmer_name="Anh Hoàng Minh Đức",
            ),
            Product(
                title="Mắc ca Kon Tum",
                description="Hạt mắc ca rang muối giòn thơm, thu hoạch vùng Kon Tum. Giàu dinh dưỡng, omega-3, phù hợp ăn vặt lành mạnh.",
                price=250000,
                unit="kg",
                image_url="https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?w=600&q=80",
                lat=14.3490,
                lng=107.9970,
                ai_badge="PASS",
                ai_comment="Hạt mắc ca đều đẹp, vỏ nứt tự nhiên, chất lượng tốt ✅",
                farmer_id="farmer_006",
                farmer_name="Ông Vũ Thanh Hải",
            ),
        ]

        for p in demo_products:
            session.add(p)
        session.commit()
        print("Seeded 6 demo products")


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    await seed_demo_data()
    yield


app = FastAPI(
    title="Kết Nối Xanh API",
    description="Agricultural marketplace & social network for Vietnam's Central Highlands",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products.router)
app.include_router(orders.router)
app.include_router(ai.router)
app.include_router(weather.router)


@app.get("/")
async def root():
    return {"message": "🌿 Kết Nối Xanh API v1.0 đang chạy!", "status": "ok"}
