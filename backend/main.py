from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

from database import db, verify_db_connection

app = FastAPI(title="Explainable AI Student Support API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await verify_db_connection()

from routes import auth, chat, admin

app.include_router(auth.router)
app.include_router(chat.router)
app.include_router(admin.router)

@app.get("/")
async def root():
    return {"message": "XAI Student Support API is running"}

@app.get("/health")
async def health():
    db_ok = await verify_db_connection()
    return {
        "status": "healthy",
        "database": "connected" if db_ok else "disconnected"
    }
