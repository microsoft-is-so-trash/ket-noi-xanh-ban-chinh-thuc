import uuid
from typing import List, Optional

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlmodel import Session

from models.chat import ChatMessage
from models.database import get_session
from services.gemini_service import chat_with_ai, validate_image

router = APIRouter(prefix="/ai", tags=["ai"])


class MessageInput(BaseModel):
    role: str  # "user" | "model"
    content: str


class ChatRequest(BaseModel):
    messages: List[MessageInput]
    user_role: str  # "farmer" | "buyer"
    session_id: Optional[str] = None


class ValidateImageRequest(BaseModel):
    image_url: str


@router.post("/chat")
async def ai_chat(data: ChatRequest, session: Session = Depends(get_session)):
    session_id = data.session_id or str(uuid.uuid4())

    # Persist conversation to DB
    for msg in data.messages:
        chat_msg = ChatMessage(
            session_id=session_id,
            role=msg.role,
            content=msg.content,
            user_role=data.user_role,
        )
        session.add(chat_msg)
    session.commit()

    messages_dict = [{"role": m.role, "content": m.content} for m in data.messages]
    response_text = await chat_with_ai(messages_dict, data.user_role)

    ai_msg = ChatMessage(
        session_id=session_id,
        role="model",
        content=response_text,
        user_role=data.user_role,
    )
    session.add(ai_msg)
    session.commit()

    return {"response": response_text, "session_id": session_id}


@router.post("/validate-image")
async def validate_product_image(data: ValidateImageRequest):
    return await validate_image(data.image_url)
