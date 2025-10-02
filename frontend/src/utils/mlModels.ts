import axios from "axios";
import type { FeaturePayload, SingleResult, BatchResult, ChartsBundle } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://127.0.0.1:5000",
  timeout: 60_000,
});

/**
 * Predict for a single student.
 * Expects fields that match the scaler/model training order on the backend.
 */
export async function predictSingle(payload: FeaturePayload) {
  // JSON endpoint on your Flask app (add a small route that calls single_predict_payload and returns jsonify(result))
  const { data } = await api.post<SingleResult>("/api/predict", payload);
  return data;
}

/**
 * Run batch predictions for a CSV file.
 * Sends multipart/form-data with the file under key `file`.
 */
export async function predictBatch(file: File) {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post<BatchResult>("/api/batch", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

/**
 * Build analytics (risk dist, GPA bins, factor analysis) from a CSV.
 * If CSV lacks predictions, backend will run batch prediction first.
 */
export async function generateAnalytics(file: File) {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post<ChartsBundle>("/api/analytics", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

/**
 * Optional: health check to show model status on Dashboard.
 */
export async function getHealth() {
  try {
    const { data } = await api.get<{ status: string; model: string; accuracy: string }>("/api/health");
    return data;
  } catch {
    return { status: "unavailable", model: "Hybrid DL based CNN+LSTM Model v1.1", accuracy: "91.5% Accuracy" };
  }
}
