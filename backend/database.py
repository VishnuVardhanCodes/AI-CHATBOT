import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.student_support

async def verify_db_connection():
    try:
        await client.admin.command('ismaster')
        print("Successfully connected to MongoDB")
        return True
    except Exception as e:
        print(f"Could not connect to MongoDB: {e}")
        return False
