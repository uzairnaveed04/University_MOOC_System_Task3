from flask import Flask, request, jsonify
import pandas as pd, joblib, tensorflow as tf

app = Flask(__name__)

scaler = joblib.load("models/scaler.pkl")
label_encoder = joblib.load("models/label_encoder.pkl")
model = tf.keras.models.load_model("models/student_model.h5")

feature_cols = ["course1_marks","course2_marks","course3_marks","course4_marks","course5_marks",
                "studyHours","totalcredithours","previousCGPA","currentCGPA"]

@app.route("/api/predict", methods=["POST"])
def predict():
    data = request.get_json()
    x = pd.DataFrame([data], columns=feature_cols)
    xs = scaler.transform(x)
    xs = xs.reshape((xs.shape[0], xs.shape[1], 1))
    cgpa_pred, reco_probs = model.predict(xs, verbose=0)
    idx = reco_probs.argmax(axis=1)[0]
    return jsonify({
        "reg_no": data.get("Registration Number","N/A"),
        "inputs": data,
        "pred_next_semester_CGPA": float(cgpa_pred[0,0]),
        "pred_recommendation": label_encoder.inverse_transform([idx])[0],
        "probabilities": { c: float(reco_probs[0,i]) for i,c in enumerate(label_encoder.classes_) }
    })

@app.route("/api/health")
def health():
    return jsonify({"status":"ok","model":"Hybrid DL based CNN+LSTM Model v1.1","accuracy":"91.5% Accuracy"})

if __name__ == "__main__":
    app.run(debug=True)
