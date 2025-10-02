import axios from "axios"
import type { FeaturePayload, SingleResult, BatchResult, ChartsBundle } from "../types"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://127.0.0.1:5000",
  timeout: 60000,
})

export async function predictSingle(payload: FeaturePayload){
  // Frontend mirrors the Flask route: /single via form POST.
  // If you prefer JSON API, add a /api/predict endpoint on backend and post there.
  const url = "/single" // not used directly; we’ll call /api if you add it
  // Recommended: create a JSON endpoint on backend:
  const { data } = await api.post<SingleResult>("/api/predict", payload)
  return data
}

export async function predictBatch(file: File){
  const form = new FormData()
  form.append("file", file)
  const { data } = await api.post<BatchResult>("/api/batch", form, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  return data
}

export async function analyticsFromCsv(file: File){
  const form = new FormData()
  form.append("file", file)
  const { data } = await api.post<ChartsBundle>("/api/analytics", form, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  return data
}
