import pickle
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

# --------------------------
# Training Data
# --------------------------
X = [
    "coding math logic computer",
    "programming software developer",
    "design art creativity ui ux",
    "drawing graphic animation",
    "biology helping doctor nurse",
    "medical patient hospital",
    "business economics leadership",
    "marketing finance entrepreneur"
]

y = [
    "tech", "tech",
    "design", "design",
    "medical", "medical",
    "business", "business"
]

# --------------------------
# Vectorize Text
# --------------------------
vectorizer = CountVectorizer()
X_vec = vectorizer.fit_transform(X)

# --------------------------
# Train Model
# --------------------------
model = MultinomialNB()
model.fit(X_vec, y)

# --------------------------
# Save Files
# --------------------------
with open("model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)

print("✅ model.pkl and vectorizer.pkl saved successfully!")

import pickle

# Load the model and vectorizer
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

with open("vectorizer.pkl", "rb") as f:
    vectorizer = pickle.load(f)

# Example user input (quiz answers)
answers = "I love coding and logic problems"

# Transform input and predict
X_vec = vectorizer.transform([answers])
prediction = model.predict(X_vec)[0]

print("Predicted Career:", prediction)