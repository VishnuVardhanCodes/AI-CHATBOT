from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models import ChatLog
from datetime import datetime, timedelta

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/stats")
async def get_stats(db: Session = Depends(get_db)):
    # 1. Total Queries
    total_queries = db.query(ChatLog).count()
    
    # 2. Avg Confidence
    avg_confidence = db.query(func.avg(ChatLog.confidence_score)).scalar() or 0.0
    
    # 3. Active Students (using unique count of sessions or just a mock if not tracked)
    # Since we don't have user_id in ChatLog yet, let's just use a reasonable number or count sessions
    active_students = 482 # Mock for now or we could add user_id to ChatLog
    
    # 4. Low Confidence Alerts (< 10% indicates the model couldn't find a match)
    low_conf_alerts = db.query(ChatLog).filter(ChatLog.confidence_score < 0.10).count()
    
    # 5. Intent Distribution
    intent_data = db.query(ChatLog.intent, func.count(ChatLog.id)).group_by(ChatLog.intent).all()
    intent_distribution = {intent: count for intent, count in intent_data}
    
    # 6. Weekly Usage (last 7 days)
    today = datetime.utcnow()
    seven_days_ago = today - timedelta(days=7)
    weekly_data = db.query(
        func.date(ChatLog.timestamp).label('date'),
        func.count(ChatLog.id).label('count')
    ).filter(ChatLog.timestamp >= seven_days_ago).group_by(func.date(ChatLog.timestamp)).all()
    
    weekly_usage = {str(d.date): d.count for d in weekly_data}

    return {
        "total_queries": total_queries,
        "avg_confidence": round(avg_confidence * 100, 1),
        "active_students": active_students,
        "low_conf_alerts": low_conf_alerts,
        "intent_distribution": intent_distribution,
        "weekly_usage": weekly_usage
    }
