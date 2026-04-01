import os
import asyncio
from dotenv import load_dotenv

os.environ["PROTOCOL_BUFFERS_PYTHON_IMPLEMENTATION"] = "python"
load_dotenv()
import google.generativeai as genai

api_key = os.getenv("GEMINI_API_KEY")
print(f"API Key found: {'Yes' if api_key else 'No'} - {api_key[:10] if api_key else ''}...")

genai.configure(api_key=api_key)

async def test():
    try:
        model = genai.GenerativeModel("gemini-1.5-flash", system_instruction="Thử nghiệm system prompt.")
        chat = model.start_chat()
        res = chat.send_message("Xin chào!")
        print("Success! Response:")
        print(res.text)
    except Exception as e:
        import traceback
        print("Error encountered:")
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(test())
