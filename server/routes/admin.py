from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
import os

router = APIRouter(prefix="/admin", tags=["admin"])

# DB Injection
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.student_support

@router.get("/analytics")
async def get_analytics():
    # Mock analytics data
    return {
        "total_queries": 1250,
        "intent_distribution": {
            "exam_schedule": 450,
            "admissions": 300,
            "fees": 250,
            "attendance": 150,
            "results": 100
        },
        "average_confidence": 0.82,
        "user_satisfaction": 4.5
    }

@router.get("/feedback")
async def get_feedback():
    cursor = db.feedback.find().limit(20)
    feedback_list = await cursor.to_list(length=20)
    return feedback_list
