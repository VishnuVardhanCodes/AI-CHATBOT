# Explainable AI Student Support Chatbot

Full-stack application with a React frontend and FastAPI backend, featuring explainable AI for student support.

## Setup

### Backend
1. `cd backend`
2. `python -m venv venv`
3. `.\venv\Scripts\activate`
4. `pip install -r requirements.txt`
5. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Tech Stack
- **Frontend**: React, Tailwind CSS, Framer Motion
- **Backend**: FastAPI, MongoDB (Motor)
- **AI**: Scikit-learn (TF-IDF + Logistic Regression), SHAP (Explainability)
