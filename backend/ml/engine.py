import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import shap
import pickle
import os

class IntentClassifier:
    def __init__(self):
        self.vectorizer = TfidfVectorizer()
        self.model = LogisticRegression()
        self.intents = []
        self.is_trained = False

    def train(self, data=None):
        # Default training data for demo
        training_data = [
            ("When are the exams starting?", "exam_schedule"),
            ("Show me the exam timetable", "exam_schedule"),
            ("How to apply for admission?", "admissions"),
            ("What is the last date for admission?", "admissions"),
            ("How much is the semester fee?", "fees"),
            ("Fee payment deadline", "fees")
        ]
        
        texts, labels = zip(*training_data)
        X = self.vectorizer.fit_transform(texts)
        self.model.fit(X, labels)
        self.is_trained = True

    def predict(self, text):
        if not self.is_trained:
            self.train()
            
        X = self.vectorizer.transform([text])
        probs = self.model.predict_proba(X)[0]
        max_idx = np.argmax(probs)
        confidence = probs[max_idx]
        intent = self.model.classes_[max_idx]
        
        # Simple keyword extraction
        keywords = [word for word in text.split() if len(word) > 3]
        
        return {
            "intent": intent if confidence > 0.4 else "fallback",
            "confidence": float(confidence),
            "keywords": keywords[:5],
            "reasoning": f"Matched the '{intent}' class with {confidence:.2f} confidence via TF-IDF Vectorization."
        }
