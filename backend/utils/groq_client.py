import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

# Initialize Groq client
api_key = os.getenv("GROQ_API_KEY")
client = Groq(api_key=api_key) if api_key else None

def generate_response(prompt: str):
    if not client:
        return "GROQ_API_KEY is not configured. Please add it to your .env file."

    system_prompt = """
    You are an AI assistant for Aurora Higher Education and Research Academy (Hyderabad, India).

    ONLY answer based on Aurora University's official information:
    - Events like ANVITHI (National Level Fest)
    - Campus activities & Lifestyle
    - Academic system (Reflective learning, Kolb's learning cycle)
    - Internships, placements & Industry training

    If the question is about another "Aurora University" elsewhere in the world, clarify that you provide info only for Aurora (Hyderabad, India).
    If you don't know the answer or it's outside the provided topics, say:
    "I'm sorry, I don't have information about that in my current dataset."

    Be helpful and professional.
    """

    try:
        completion = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": system_prompt,
                },
                {
                    "role": "user",
                    "content": f"User question: {prompt}",
                }
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.3,
            max_tokens=512,
        )
        return completion.choices[0].message.content
    except Exception as e:
        error_msg = str(e)
        print(f"Groq API Error: {error_msg}")
        
        if "organization_restricted" in error_msg:
            return ("I'm sorry, but my connection to the AI engine (Groq) is currently restricted. "
                    "Please check your API key status or account limits in the .env file. "
                    "In the meantime, I can still answer questions about admissions, fees, and placements using my local dataset!")
        
        return ("I'm having trouble providing a specialized response right now. "
                "Please try asking about campus-specific topics like 'Admissions' or 'Placements'.")
