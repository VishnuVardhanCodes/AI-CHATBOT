from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import pandas as pd
import pickle
import os
import nltk
from nltk.stem import PorterStemmer
import re

# Initialize stemmer
stemmer = PorterStemmer()

def preprocess_text(text):
    # Lowercase, remove special chars, and stem
    text = str(text).lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    words = text.split()
    stemmed_words = [stemmer.stem(word) for word in words]
    return " ".join(stemmed_words)

def train_model():
    # Load dataset
    csv_path = os.path.join(os.path.dirname(__file__), "aurora_dataset.csv")
    if not os.path.exists(csv_path):
        print(f"Dataset not found at {csv_path}")
        return

    df = pd.read_csv(csv_path)
    # Apply preprocessing (STREMMING)
    print("Pre-processing data with stemming...")
    df['processed_text'] = df['text'].apply(preprocess_text)
    
    # Split data with STRATIFICATION
    X_train, X_test, y_train, y_test = train_test_split(
        df["processed_text"], 
        df["label"], 
        test_size=0.15,
        random_state=42,
        stratify=df["label"]
    )

    # Initialize Vectorizer
    vectorizer = TfidfVectorizer(
        ngram_range=(1, 2),
        max_features=1000,
        stop_words='english'
    )
    
    # Switch to RandomForest for HIGHER CONFIDENCE scores (Decision trees are more polarized)
    model = RandomForestClassifier(
        n_estimators=200,      # 🔥 High number of trees
        max_depth=None,        # 🔥 Allow trees to be very specific
        min_samples_split=2,
        random_state=42,
        class_weight='balanced'
    )
    
    # Fit transform
    X_train_vec = vectorizer.fit_transform(X_train)
    model.fit(X_train_vec, y_train)
    
    # Evaluate
    X_test_vec = vectorizer.transform(X_test)
    y_pred = model.predict(X_test_vec)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\nModel Training Results (High Confidence Model):")
    print(f"Accuracy: {accuracy * 100:.2f}%")
    
    # Save the vectorizer and model
    ml_dir = os.path.dirname(__file__)
    with open(os.path.join(ml_dir, "vectorizer.pkl"), "wb") as f:
        pickle.dump(vectorizer, f)
        
    with open(os.path.join(ml_dir, "model.pkl"), "wb") as f:
        pickle.dump(model, f)
        
    print("Higher-confidence RandomForest model saved successfully.")

if __name__ == "__main__":
    train_model()

if __name__ == "__main__":
    train_model()
