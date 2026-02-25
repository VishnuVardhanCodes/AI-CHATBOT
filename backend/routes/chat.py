from fastapi import APIRouter, Depends, HTTPException
from ml.engine import IntentClassifier
from models.schemas import ChatMessage, ExplanationSchema
from datetime import datetime

router = APIRouter(prefix="/chat", tags=["chat"])
classifier = IntentClassifier()

@router.post("/query")
async def query(message: ChatMessage):
    # Process query through ML engine
    prediction = classifier.predict(message.content)
    
    # Dummy logic for source attribution based on intent
    sources = {
        "exam_schedule": "Academic Calendar 2026",
        "admissions": "University Admission Handbook",
        "fees": "Student Finance Portal"
    }
    
    explanation = ExplanationSchema(
        reasoning=prediction["reasoning"],
        confidence_score=prediction["confidence"],
        detected_intent=prediction["intent"],
        keywords_detected=prediction["keywords"],
        data_source=sources.get(prediction["intent"], "General Knowledge Base"),
        similar_questions=["When are exams?", "Exam dates?"]
    )
    
    return {
        "answer": f"Processing your request for {prediction['intent']}...",
        "explanation": explanation
    }
