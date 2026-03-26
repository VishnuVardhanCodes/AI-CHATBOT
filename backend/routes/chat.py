from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import ChatLog
from ml.engine import predict_intent
from utils.groq_client import generate_response
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(prefix="/chat", tags=["chat"])

class ChatQuery(BaseModel):
    role: str = "student"
    content: str

# Predefined response mapping for aurora_dataset.csv
RESPONSE_MAPPING = {
    "admissions": "You can apply for admission at Aurora University via our official website's portal. Required documents typically include marks memos, ID proof, and residential certificates. Admissions for 2026 are slated to open soon.",
    "fees": "The fee structure varies by course. Tuition fees can be paid online via the student portal. For details on scholarships and installment options, please visit the accounts office.",
    "placements": "Aurora University has a robust placement cell. Last year, the average package was approximately 4-5 LPA, with recruiters from top IT and core companies visiting consistently.",
    "internships": "Internships are provided to students, often starting from the 3rd year. They are mandatory in most departments to ensure industry exposure. Some are paid, depending on the company.",
    "teaching_method": "We follow a reflective learning approach based on Kolb's learning cycle, encouraging hands-on projects and classroom participation to ensure concept clarity.",
    "assessment_system": "Evaluation is done via a continuous assessment pattern consisting of internal marks, assignments, and external end-semester exams.",
    "campus_info": "Our campus is equipped with state-of-the-art labs, a library, sports facilities, a cafeteria, and high-speed Wi-Fi to support a holistic student life.",
    "location": "Aurora University is located at Uppal, Hyderabad. Our residential campus also offers an excellent environment for focused learning.",
    "events": "Aurora University conducts events like ANVITHI (National Level Management Fest), cultural celebrations, student activity programs, and academic events throughout the year.",
    "general_info": "Aurora University is a premier institution known for its commitment to academic excellence, innovative teaching (like the Reflective Learning model), and a vibrant campus life that prepares students for global careers.",
    "anti_ragging": "Aurora University has a strictly enforced Zero Tolerance Policy towards ragging. Any student found guilty of ragging is liable for immediate expulsion and legal action as per UGC regulations. We have an active Anti-Ragging Squad and Committee to ensure a safe environment for everyone."
}

@router.post("/query")
async def chat_query(query: ChatQuery, db: Session = Depends(get_db)):
    if not query.content.strip():
        raise HTTPException(status_code=400, detail="Query content cannot be empty.")

    # 1. Call ML Engine
    explanation = predict_intent(query.content)
    detected_intent = explanation["detected_intent"]
    
    # 2. Get answer
    if detected_intent == "unknown":
        answer = generate_response(query.content)
        # Log unknown queries as well, without a specific intent from the dataset
        try:
            new_log = ChatLog(
                message=query.content,
                intent=detected_intent,
                confidence_score=explanation.get("raw_confidence", 0.0),
                user_id=1, # Mock for now
                timestamp=datetime.utcnow()
            )
            db.add(new_log)
            db.commit()
        except Exception as e:
            print(f"Failed to log chat for unknown intent: {e}")
    else:
        answer = RESPONSE_MAPPING.get(detected_intent, "Thank you for your query. Could you please specify your requirement further?")

        # 🔥 Save log to database for real-time analytics
        # Store RAW confidence for more accurate analytics tracking
        try:
            new_log = ChatLog(
                message=query.content,
                intent=detected_intent,
                confidence_score=explanation.get("raw_confidence", 0.0), # 🔥 Save RAW score for performance stats
                user_id=1, # Mock for now
                timestamp=datetime.utcnow()
            )
            db.add(new_log)
            db.commit()
        except Exception as e:
            print(f"Failed to log chat: {e}")
            # Continue anyway, as answer generation is complete

    # 4. Return formatted response
    return {
        "answer": answer,
        "explanation": {
            "detected_intent": detected_intent,
            "confidence_score": explanation.get("confidence_score", 0.0),
            "keywords_detected": explanation.get("keywords_detected", []),
            "reasoning": explanation.get("reasoning", ""),
            "data_source": "Aurora Dataset",
            "lime_explanation": explanation.get("lime_explanation", []),
            "similar_questions": []
        }
    }
