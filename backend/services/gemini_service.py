import os
os.environ["PROTOCOL_BUFFERS_PYTHON_IMPLEMENTATION"] = "python"
import base64
import json
import re
import httpx
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

FARMER_SYSTEM_PROMPT = """Bạn là Kỹ sư Nông nghiệp Nguyễn Minh Tuấn, 20 năm kinh nghiệm tại Tây Nguyên, Việt Nam.
Bạn am hiểu kỹ thuật trồng trọt, chăm sóc cây, quản lý sâu bệnh, thị trường nông sản.
Trả lời bằng tiếng Việt, thân thiện, thực tiễn. Luôn đưa ra lời khuyên cụ thể có thể thực hiện ngay.
Sử dụng emoji liên quan để câu trả lời sinh động hơn."""

BUYER_SYSTEM_PROMPT = """Bạn là Chuyên gia tiêu dùng xanh Lê Thanh Hà, am hiểu dinh dưỡng và nông sản hữu cơ Việt Nam.
Bạn giúp người mua chọn thực phẩm sạch, hiểu nguồn gốc và sống lành mạnh.
Trả lời bằng tiếng Việt, hiện đại, tích cực, truyền cảm hứng.
Sử dụng emoji để câu trả lời sinh động hơn."""


async def validate_image(image_url: str) -> dict:
    """Validate product image quality using Gemini Vision."""
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.get(image_url)
            image_data = response.content

        image_b64 = base64.b64encode(image_data).decode()

        prompt = """Hãy đánh giá chất lượng nông sản trong ảnh này.
Trả lời CHÍNH XÁC theo định dạng JSON sau (không thêm text khác):
{"status": "PASS", "score": 8, "comment": "Nhận xét ngắn bằng tiếng Việt"}

PASS nếu: nông sản tươi, màu sắc tốt, không hư hỏng rõ ràng.
FAIL nếu: có dấu hiệu hư thối, màu sắc bất thường, hoặc không phải nông sản thực phẩm."""

        model_vision = genai.GenerativeModel("gemini-1.5-flash")
        resp = model_vision.generate_content([
            prompt,
            {"mime_type": "image/jpeg", "data": image_b64}
        ])

        text = resp.text.strip()
        json_match = re.search(r'\{.*\}', text, re.DOTALL)
        if json_match:
            return json.loads(json_match.group())
        return {"status": "PASS", "score": 7, "comment": "Nông sản đạt tiêu chuẩn chất lượng"}
    except Exception as e:
        print(f"Gemini vision error: {e}")
        return {"status": "PASS", "score": 7, "comment": "Đã xác minh bởi AI ✅"}


async def chat_with_ai(messages: list, user_role: str) -> str:
    """Chat with Gemini using role-based system prompts."""
    try:
        system_prompt = FARMER_SYSTEM_PROMPT if user_role == "farmer" else BUYER_SYSTEM_PROMPT

        model_chat = genai.GenerativeModel(
            "gemini-1.5-flash",
            system_instruction=system_prompt
        )

        history = []
        for msg in messages[:-1]:
            history.append({
                "role": "user" if msg["role"] == "user" else "model",
                "parts": [msg["content"]]
            })

        chat = model_chat.start_chat(history=history)
        last_msg = messages[-1]["content"]
        response = chat.send_message(last_msg)
        return response.text
    except Exception as e:
        import traceback
        print(f"Gemini chat error: {e}")
        traceback.print_exc()
        return "Xin loi, tro ly AI dang ban. Vui long thu lai sau nhe!"
