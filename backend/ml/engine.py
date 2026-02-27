import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import shap
from lime.lime_text import LimeTextExplainer
import pickle
import os

class IntentClassifier:
    def __init__(self):
        self.vectorizer = TfidfVectorizer()
        self.model = LogisticRegression()
        self.intents = []
        self.is_trained = False
        self.lime_explainer = LimeTextExplainer(class_names=None) # Will set class names after training

    def train(self, data=None):
        # Default training data for demo
        training_data = [
            ("When are the exams starting?", "exam_schedule"),
            ("Show me the exam timetable", "exam_schedule"),
            ("How to apply for admission?", "admissions"),
            ("What is the last date for admission?", "admissions"),
            ("How much is the semester fee?", "fees"),
            ("Fee payment deadline", "fees"),
            ("I need help with my courses", "course_info"),
            ("Who is the professor for CS101?", "course_info")
        ]
        
        texts, labels = zip(*training_data)
        X = self.vectorizer.fit_transform(texts)
        self.model.fit(X, labels)
        self.is_trained = True
        self.lime_explainer.class_names = list(self.model.classes_)

    def get_lime_explanation(self, text):
        if not self.is_trained:
            self.train()
            
        def predictor(texts):
            return self.model.predict_proba(self.vectorizer.transform(texts))
        
        exp = self.lime_explainer.explain_instance(text, predictor, num_features=6)
        return [{"word": word, "weight": float(weight)} for word, weight in exp.as_list()]

    def get_shap_explanation(self, text):
        if not self.is_trained:
            self.train()
            
        # For simplicity with LogisticRegression + TF-IDF, we can use a basic explainer
        # or LinearExplainer if we handle the transformation.
        # Let's use a simple approach: get feature names and multiply by coeffs for the predicted class
        X = self.vectorizer.transform([text])
        prediction = self.model.predict(X)[0]
        class_idx = list(self.model.classes_).index(prediction)
        
        feature_names = self.vectorizer.get_feature_names_out()
        coeffs = self.model.coef_[class_idx]
        
        # Get active features in the current text
        active_indices = X.indices
        explanations = []
        for idx in active_indices:
            explanations.append({
                "feature": feature_names[idx],
                "value": float(coeffs[idx] * X[0, idx])
            })
            
        # Sort by impact
        explanations.sort(key=lambda x: abs(x["value"]), reverse=True)
        return explanations[:6]

    def predict(self, text, explain=True):
        if not self.is_trained:
            self.train()
            
        X = self.vectorizer.transform([text])
        probs = self.model.predict_proba(X)[0]
        max_idx = np.argmax(probs)
        confidence = probs[max_idx]
        intent = self.model.classes_[max_idx]
        
        response = {
            "intent": intent if confidence > 0.4 else "fallback",
            "confidence": float(confidence),
            "keywords": [word for word in text.split() if len(word) > 3][:5],
            "reasoning": f"Matched the '{intent}' class with {confidence:.2f} confidence via TF-IDF Vectorization."
        }

        if explain:
            response["lime_explanation"] = self.get_lime_explanation(text)
            response["shap_explanation"] = self.get_shap_explanation(text)
            
        return response
