from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json, os, pickle, random
from difflib import get_close_matches

app = Flask(__name__)
CORS(app)

# =========================
# JSON FILES
# =========================
USER_FILE = "users.json"
RESULT_FILE = "results.json"
FEEDBACK_FILE = "sample.json"
NOTES_FILE = "notes.json"

# Ensure JSON files exist
for file, default in [(USER_FILE, []), (RESULT_FILE, []), (FEEDBACK_FILE, []), (NOTES_FILE, {})]:
    if not os.path.exists(file):
        with open(file, 'w') as f:
            json.dump(default, f, indent=2)

# =========================
# USER FUNCTIONS
# =========================
def read_users():
    try:
        with open(USER_FILE, "r") as f:
            return json.load(f)
    except:
        return []

def write_users(data):
    with open(USER_FILE, "w") as f:
        json.dump(data, f, indent=4)

# =========================
# RESULT FUNCTIONS
# =========================
def read_results():
    try:
        with open(RESULT_FILE, "r") as f:
            return json.load(f)
    except:
        return []

def write_results(data):
    with open(RESULT_FILE, "w") as f:
        json.dump(data, f, indent=4)

# =========================
# ROUTES
# =========================
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

# -------------------------
# Register
# -------------------------
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    users = read_users()
    for user in users:
        if user['email'] == data['email']:
            return jsonify({"message": "Email already exists"}), 400
    users.append(data)
    write_users(users)
    return jsonify({"message": "Registered successfully"})

# -------------------------
# Login
# -------------------------
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    users = read_users()
    for user in users:
        if user['email'] == data['email'] and user['password'] == data['password']:
            return jsonify({"message": "Login successful","name": user['name'], "email": user['email']})
    return jsonify({"message": "Invalid credentials"}), 401

# -------------------------
# Notes
# -------------------------
@app.route('/save-notes', methods=['POST'])
def save_notes():
    data = request.get_json()
    username = data.get("username")
    note = data.get("note", "")
    datetime_str = data.get("datetime", "")

    if not username or not note:
        return jsonify({"message": "❌ Username or note missing"}), 400

    try:
        with open(NOTES_FILE, "r") as f:
            all_notes = json.load(f)
    except:
        all_notes = {}

    user_notes = all_notes.get(username, [])
    user_notes.append({"note": note, "datetime": datetime_str})
    all_notes[username] = user_notes

    with open(NOTES_FILE, "w") as f:
        json.dump(all_notes, f, indent=2)
    return jsonify({"message": "✅ Note saved!"})

@app.route('/get-notes/<username>', methods=['GET'])
def get_notes(username):
    try:
        with open(NOTES_FILE, "r") as f:
            all_notes = json.load(f)
        return jsonify({"notes": all_notes.get(username, [])})
    except:
        return jsonify({"notes": []})

# -------------------------
# Feedback
# -------------------------
@app.route('/submit-feedback', methods=['POST'])
def submit_feedback():
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    if not name or not email or not message:
        return jsonify({"message": "❌ All fields required"}), 400

    try:
        with open(FEEDBACK_FILE, "r") as f:
            feedbacks = json.load(f)
    except:
        feedbacks = []

    feedbacks.append({"name": name, "email": email, "message": message})
    with open(FEEDBACK_FILE, "w") as f:
        json.dump(feedbacks, f, indent=2)
    return jsonify({"message": "✅ Feedback submitted successfully!"})

# =========================
# ML MODEL LOADING
# =========================
try:
    model = pickle.load(open("model.pkl", "rb"))
    vectorizer = pickle.load(open("vectorizer.pkl", "rb"))
except:
    model = None
    vectorizer = None

# =========================
# Load intents for chatbot
# =========================
try:
    with open("intents.json") as f:
        intents = json.load(f)
except:
    intents = {"intents": []}

# -------------------------
# ML Prediction Route
# -------------------------
@app.route('/predict', methods=['POST'])
def predict():
    if not model or not vectorizer:
        return jsonify({"message": "Model not loaded"}), 500

    data = request.json
    answers = " ".join(data.get("answers", []))
    vec = vectorizer.transform([answers])
    result = model.predict(vec)[0]

    return jsonify({"career": result})

# -------------------------
# Chatbot Logic
# -------------------------
from difflib import SequenceMatcher
import random

def similarity(a, b):
    return SequenceMatcher(None, a, b).ratio()

def get_bot_reply(msg):
    msg = msg.lower()
    best_match = None
    best_score = 0

    for intent in intents["intents"]:
        for pattern in intent["patterns"]:
            # Exact word overlap score
            pattern_words = pattern.lower().split()
            msg_words = msg.split()
            match_count = sum(1 for w in pattern_words if w in msg_words)
            score_overlap = match_count / max(len(pattern_words), 1)

            # Fuzzy similarity score
            score_fuzzy = similarity(msg, pattern.lower())

            score = max(score_overlap, score_fuzzy)
            if score > best_score:
                best_score = score
                best_match = intent

    if best_score >= 0.5 and best_match:
        return random.choice(best_match["responses"])
    
    return "I didn't understand. Ask about careers 😊"

@app.route('/chat', methods=['POST'])
def chat():
    data = request.json
    msg = data.get("message", "")
    reply = get_bot_reply(msg)
    return jsonify({"reply": reply})

import pickle

with open("model.pkl", "rb") as f:
    model = pickle.load(f)

with open("vectorizer.pkl", "rb") as f:
    vectorizer = pickle.load(f)
    
# =========================
if __name__ == '__main__':
    app.run(debug=True)