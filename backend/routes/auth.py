from fastapi import APIRouter, Depends, HTTPException, status
from models.schemas import UserSchema
from middleware.auth import get_password_hash, create_access_token
from motor.motor_asyncio import AsyncIOMotorClient
import os

router = APIRouter(prefix="/auth", tags=["auth"])

# This would normally be injected via dependency
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.student_support

@router.post("/signup")
async def signup(user: UserSchema):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    user_dict = user.dict()
    user_dict["password"] = hashed_password
    
    await db.users.insert_one(user_dict)
    return {"message": "User created successfully"}

@router.post("/login")
async def login(credentials: dict):
    user = await db.users.find_one({"email": credentials.get("email")})
    if not user:
        raise HTTPException(status_code=400, detail="Invalid credentials")
    
    # Normally check password here
    token = create_access_token({"sub": user["email"]})
    return {"access_token": token, "token_type": "bearer"}
