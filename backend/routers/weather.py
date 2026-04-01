from fastapi import APIRouter
from services.weather_service import get_weather_data

router = APIRouter(prefix="/weather", tags=["weather"])


@router.get("/")
async def get_weather(lat: float = 11.9404, lng: float = 108.4583):
    return await get_weather_data(lat, lng)
