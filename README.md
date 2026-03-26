# 🎓 Explainable AI-Based Intelligent Chatbot for Student Support Systems

A full-stack **Explainable AI (XAI)** powered chatbot designed to provide transparent and intelligent student support services.

This system uses **Machine Learning (TF-IDF + Logistic Regression)** to classify student queries and provides interpretable explanations for every response.

---

## 🚀 Project Overview

The Explainable AI Student Support Chatbot is built to:

- Assist students with academic queries (Exams, Fees, Admissions, etc.)
- Classify user intent using Machine Learning
- Provide confidence scores
- Explain reasoning behind predictions
- Offer admin analytics dashboard
- Ensure transparency and accountability using Explainable AI (XAI)

---

## 🧠 Explainable AI Features

For every chatbot response, the system provides:

- ✅ Detected Intent
- 📊 Confidence Score
- 🧩 Keywords Identified
- 🧠 Model Reasoning
- 📚 Data Source Used
- 🔁 Similar Questions
- ⚠ Low Confidence Alerts

This aligns with Explainable AI principles for transparency, fairness, and trust.

---

## 🏗 System Architecture

Frontend (React + Vite)  
        ↓  
FastAPI Backend  
        ↓  
Intent Classifier (TF-IDF + Logistic Regression)  
        ↓  
MongoDB Database  

---

## 🛠 Tech Stack

### 🔹 Frontend
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

### 🔹 Backend
- FastAPI
- MongoDB (Motor)
- Pydantic
- JWT Authentication

### 🔹 AI / ML
- Scikit-Learn
- TF-IDF Vectorizer
- Logistic Regression
- NumPy
- Pandas

---

## 📁 Project Structure

```
AI-CHATBOT/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── App.jsx
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── ml/
│   │   └── engine.py
│   ├── main.py
│   └── database.py
│
├── .gitignore
└── README.md
```

---

# ⚙️ Project Setup Guide

## 🔹 1. Clone the Repository

```bash
git clone https://github.com/VishnuVardhanCodes/AI-CHATBOT.git
cd AI-CHATBOT
```

---

# 🔹 2. Backend Setup (FastAPI)

## Step 1: Navigate to backend folder

```bash
cd backend
```

## Step 2: Create virtual environment

```bash
python -m venv venv
```

## Step 3: Activate environment

### Windows:
```bash
venv\Scripts\activate
```

### Mac/Linux:
```bash
source venv/bin/activate
```

## Step 4: Install dependencies

```bash
pip install -r requirements.txt
```

If requirements.txt is not created yet:

```bash
pip install fastapi uvicorn motor scikit-learn numpy pandas python-jose passlib
```

## Step 5: Run backend server

```bash
uvicorn main:app --reload
python -m uvicorn main:app --port 8000 --reload
```

Backend runs at:

```
http://localhost:8000
```

Health check:

```
http://localhost:8000/health
```

---

# 🔹 3. MongoDB Setup

### Option 1: MongoDB Atlas (Cloud)

- Create a cluster
- Get connection string
- Add it inside backend `.env` file:

```
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Option 2: Local MongoDB

```
mongodb://localhost:27017
```

---

# 🔹 4. Frontend Setup (React + Vite)

Open a new terminal.

## Step 1:

```bash
cd frontend
```

## Step 2:

```bash
npm install
```

## Step 3:

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 🔐 Environment Variables (Backend)

Create a `.env` file inside the backend folder:

```
MONGO_URI=
SECRET_KEY=
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

# 📊 Verification

### Backend Test

```bash
curl http://localhost:8000/health
```

### Manual Testing

Ask queries like:

- "When are exams?"
- "What is the fee structure?"
- "How to apply for admission?"

Verify that:

- Intent is detected
- Confidence score is displayed
- Reasoning is shown
- Explanation panel updates properly

---

# 🧪 Future Enhancements

- Model persistence using Pickle
- SHAP integration for feature-level explanation
- Retrieval-Augmented Generation (RAG)
- Role-based admin control
- Docker deployment
- CI/CD integration

---

# 🎯 Academic Relevance

This project demonstrates:

- Explainable AI implementation
- Intent classification
- Model interpretability
- Full-stack AI system design
- Human-centered AI principles

---

# 👨‍💻 Author

**Vishnu Vardhan**  
GitHub: https://github.com/VishnuVardhanCodes  

---

# ⭐ Support

If you find this project useful, please give it a ⭐ on GitHub!