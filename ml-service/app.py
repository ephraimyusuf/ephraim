from flask import Flask, request, jsonify
import numpy as np
from sklearn.ensemble import IsolationForest

app = Flask(__name__)

# Dummy training data (replace with real logs later)
X_train = np.random.rand(500, 4)

model = IsolationForest(contamination=0.1)
model.fit(X_train)

@app.route("/anomaly", methods=["POST"])
def anomaly():
    data = request.json

    features = np.array([[
        data["type_sql"],
        data["type_bruteforce"],
        data["type_xss"],
        data["ipRisk"]
    ]])

    score = model.decision_function(features)[0]

    # normalize to 0–100 risk score
    risk = int((1 - score) * 50)

    return jsonify({
        "anomalyScore": max(0, min(100, risk))
    })

if __name__ == "__main__":
    app.run(port=5000)