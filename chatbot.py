
import json
import nltk
import string
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

nltk.download("punkt")
nltk.download("stopwords")
from nltk.corpus import stopwords

with open("faqs.json", "r") as file:
    faqs = json.load(file)

questions = [faq["question"] for faq in faqs]
answers = [faq["answer"] for faq in faqs]

stop_words = set(stopwords.words("english"))
vectorizer = TfidfVectorizer()

def preprocess(text):
    tokens = nltk.word_tokenize(text.lower())
    tokens = [t for t in tokens if t not in string.punctuation and t not in stop_words]
    return " ".join(tokens)

preprocessed_questions = [preprocess(q) for q in questions]
tfidf_matrix = vectorizer.fit_transform(preprocessed_questions)

def get_response(user_input):
    user_input_clean = preprocess(user_input)
    user_vec = vectorizer.transform([user_input_clean])
    similarities = cosine_similarity(user_vec, tfidf_matrix)
    idx = np.argmax(similarities)
    if similarities[0, idx] > 0.2:
        return answers[idx]
    else:
        return "Sorry, I couldn't understand your question."
