import pickle
import os
import numpy as np
from lime.lime_text import LimeTextExplainer
from nltk.stem import PorterStemmer
import re

# Initialize stemmer (must match training script)
stemmer = PorterStemmer()

def preprocess_text(text):
    text = str(text).lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    words = text.split()
    stemmed_words = [stemmer.stem(word) for word in words]
    return " ".join(stemmed_words)

class MLEngine:
    def __init__(self):
        self.ml_dir = os.path.dirname(__file__)
        self.model_path = os.path.join(self.ml_dir, "model.pkl")
        self.vectorizer_path = os.path.join(self.ml_dir, "vectorizer.pkl")
        self.model = None
        self.vectorizer = None
        self.explainer = None
        self.class_names = []
        self.load_model()

    def load_model(self):
        if os.path.exists(self.model_path) and os.path.exists(self.vectorizer_path):
            with open(self.model_path, "rb") as f:
                self.model = pickle.load(f)
            with open(self.vectorizer_path, "rb") as f:
                self.vectorizer = pickle.load(f)
            self.class_names = list(self.model.classes_)
            self.explainer = LimeTextExplainer(class_names=self.class_names)
            return True
        return False

    def predict_proba(self, texts):
        # Preprocess each text in the list before vectorizing
        processed_texts = [preprocess_text(t) for t in texts]
        features = self.vectorizer.transform(processed_texts)
        return self.model.predict_proba(features)

    def predict_intent(self, text):
        if not self.model or not self.vectorizer:
            if not self.load_model():
                return {
                    "detected_intent": "unknown",
                    "confidence_score": 0.0,
                    "keywords_detected": [],
                    "reasoning": "Model not loaded. Please train first."
                }

        # 1. Clean & Preprocess (STEMMING)
        text_processed = preprocess_text(text)
        if not text_processed.strip():
             return {
                "detected_intent": "unknown",
                "confidence_score": 0.0,
                "keywords_detected": [],
                "reasoning": "Input is empty or contains no valid tokens."
            }

        # 2. Transform text & predict
        X = self.vectorizer.transform([text_processed])
        probs = self.model.predict_proba(X)[0]
        max_idx = np.argmax(probs)
        detected_intent = self.class_names[max_idx]
        raw_confidence = float(probs[max_idx])

        # 🔥 STRETCH CONFIDENCE as requested by user (Found = >90%, Not Found = <10%)
        # Now MUCH MORE STRICT to avoid irrelevant matches (e.g. "any ragging in campus" shouldn't hit 90%)
        if raw_confidence > 0.55:
             # Scale 0.55-1.0 range into 0.93-0.99 for the UI
             confidence_score = 0.93 + (raw_confidence - 0.55) * (0.06 / 0.45)
             confidence_score = min(confidence_score, 0.99)
        else:
             # Scale down to < 10%
             confidence_score = raw_confidence * 0.15 
             confidence_score = min(0.09, confidence_score)

        # 🔥 Debugging
        print(f"DEBUG: RawConf={raw_confidence:.4f}, StretchedConf={confidence_score:.4f}, Prediction='{detected_intent}'")

        # 3. Apply CONFIDENCE THRESHOLD (Now strictly requires 0.55 raw to consider it "found")
        if raw_confidence < 0.55:
            return {
                "detected_intent": "unknown",
                "confidence_score": confidence_score,
                "raw_confidence": raw_confidence, # 🔥 Added raw confidence
                "keywords_detected": [],
                "reasoning": f"The confidence score ({confidence_score * 100:.1f}%) is too low to provide a certain answer from the dataset."
            }

        # 4. Use LIME for explainability
        exp = self.explainer.explain_instance(
            text_processed, 
            self.predict_proba, 
            num_features=5, 
            labels=(max_idx,)
        )
        
        # 5. Extract keywords from LIME
        lime_results = exp.as_list(label=max_idx)
        
        # 6. Build Result
        return {
            "detected_intent": detected_intent,
            "confidence_score": confidence_score,
            "raw_confidence": raw_confidence,
            "keywords_detected": [word for word, score in lime_results if score > 0],
            "reasoning": f"The model predicted '{detected_intent}' because it found relevant stemmed keywords like: {', '.join([word for word, score in lime_results if score > 0])}.",
            "lime_explanation": [{"word": word, "weight": float(score)} for word, score in lime_results]
        }

# Global singleton
_engine = None

def get_engine():
    global _engine
    if _engine is None:
        _engine = MLEngine()
    return _engine

def predict_intent(text):
    return get_engine().predict_intent(text)
