import httpx

DALAT_LAT = 11.9404
DALAT_LNG = 108.4583

WMO_CODES = {
    0: {"vi": "Trời quang", "icon": "☀️"},
    1: {"vi": "Ít mây", "icon": "🌤️"},
    2: {"vi": "Có mây", "icon": "⛅"},
    3: {"vi": "Nhiều mây", "icon": "☁️"},
    45: {"vi": "Sương mù", "icon": "🌫️"},
    51: {"vi": "Mưa phùn", "icon": "🌦️"},
    61: {"vi": "Mưa nhỏ", "icon": "🌧️"},
    63: {"vi": "Mưa vừa", "icon": "🌧️"},
    65: {"vi": "Mưa lớn", "icon": "⛈️"},
    80: {"vi": "Mưa rào", "icon": "🌦️"},
    95: {"vi": "Dông bão", "icon": "⛈️"},
    96: {"vi": "Dông mưa đá", "icon": "⛈️"},
}


async def get_weather_data(lat: float = DALAT_LAT, lng: float = DALAT_LNG) -> dict:
    url = (
        f"https://api.open-meteo.com/v1/forecast?"
        f"latitude={lat}&longitude={lng}"
        f"&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weathercode"
        f"&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum"
        f"&timezone=Asia%2FHo_Chi_Minh&forecast_days=3"
    )
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(url)
            data = resp.json()

        current = data.get("current", {})
        daily = data.get("daily", {})

        wmo = current.get("weathercode", 0)
        weather_info = WMO_CODES.get(wmo, {"vi": "Không xác định", "icon": "🌡️"})

        temp = current.get("temperature_2m", 25)
        humidity = current.get("relative_humidity_2m", 70)
        wind = current.get("wind_speed_10m", 5)

        warning = None
        if wmo in [65, 95, 96]:
            warning = "⚠️ Nguy cơ ngập lụt - Hãy che phủ cây trồng ngay!"
        elif wmo in [61, 63, 80]:
            warning = "🌧️ Mưa vừa - Kiểm tra hệ thống thoát nước vườn"
        elif temp > 35:
            warning = "🔥 Nắng gắt - Tưới nước buổi sáng sớm và chiều mát"
        elif humidity < 40:
            warning = "💧 Độ ẩm thấp - Tăng cường tưới tiêu cho cây trồng"

        forecast = []
        days_label = ["Hôm nay", "Ngày mai", "Ngày kia"]
        for i in range(min(3, len(daily.get("weathercode", [])))):
            day_wmo = daily["weathercode"][i]
            day_info = WMO_CODES.get(day_wmo, {"vi": "N/A", "icon": "🌡️"})
            precip = daily.get("precipitation_sum", [0, 0, 0])
            forecast.append({
                "day": days_label[i],
                "icon": day_info["icon"],
                "condition": day_info["vi"],
                "max_temp": round(daily["temperature_2m_max"][i]),
                "min_temp": round(daily["temperature_2m_min"][i]),
                "rain_mm": round(precip[i], 1) if i < len(precip) else 0
            })

        return {
            "location": "Tây Nguyên, Việt Nam",
            "condition": weather_info["vi"],
            "icon": weather_info["icon"],
            "temperature": round(temp),
            "humidity": humidity,
            "wind_speed": round(wind),
            "warning": warning,
            "forecast": forecast
        }
    except Exception as e:
        print(f"Weather API error: {e}")
        return {
            "location": "Tây Nguyên, Việt Nam",
            "condition": "Có mây",
            "icon": "⛅",
            "temperature": 26,
            "humidity": 75,
            "wind_speed": 8,
            "warning": None,
            "forecast": []
        }
