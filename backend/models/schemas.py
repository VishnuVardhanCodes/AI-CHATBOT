from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime

class UserSchema(BaseModel):
    username: str = Field(...)
    email: EmailStr = Field(...)
    password: str = Field(...)
    role: str = Field(default="student")
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ChatMessage(BaseModel):
    role: str # 'user' or 'bot'
    content: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class ChatSession(BaseModel):
    user_id: str
    messages: List[ChatMessage] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ExplanationSchema(BaseModel):
    reasoning: str
    confidence_score: float
    detected_intent: str
    keywords_detected: List[str]
    data_source: str
    similar_questions: List[str]
    lime_explanation: Optional[List[dict]] = []
    shap_explanation: Optional[List[dict]] = []
