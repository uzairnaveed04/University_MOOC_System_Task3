import { useState } from "react";
import { predictSingle } from "../utils/mlModels";
import type { FeaturePayload, SingleResult } from "../types";

const initial: FeaturePayload = {
  course1_marks: 0,
  course2_marks: 0,
  course3_marks: 0,
  course4_marks: 0,
  course5_marks: 0,
  studyHours: 0,
  totalcredithours: 0,
  previousCGPA: 0,
  currentCGPA: 0,
};

export default function SinglePrediction() {
  const [form, setForm] = useState<{ reg_no?: string } & FeaturePayload>(
    ({ ...initial, "Registration Number": "" } as unknown) as { reg_no?: string } & FeaturePayload
  );
  const [result, setResult] = useState<SingleResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const payload: FeaturePayload = {
        "Registration Number": (form as any)["Registration Number"] || "",
        course1_marks: +form.course1_marks,
        course2_marks: +form.course2_marks,
        course3_marks: +form.course3_marks,
        course4_marks: +form.course4_marks,
        course5_marks: +form.course5_marks,
        studyHours: +form.studyHours,
        totalcredithours: +form.totalcredithours,
        previousCGPA: +form.previousCGPA,
        currentCGPA: +form.currentCGPA,
      };
      const data = await predictSingle(payload);
      setResult(data);
    } catch (e: any) {
      setErr(e?.message || String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Single Prediction</h1>

      <form className="form" onSubmit={submit}>
        <div className="row">
          <label>Registration Number</label>
          <input
            type="text"
            value={(form as any)["Registration Number"] || ""}
            onChange={(e) =>
              setForm((f) => ({ ...(f as any), "Registration Number": e.target.value }) as any)
            }
            required
          />
        </div>

        {[1, 2, 3, 4, 5].map((i) => (
          <div className="row" key={i}>
            <label>{`Course ${i} Marks (0-100)`}</label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={(form as any)[`course${i}_marks`] || 0}
              onChange={(e) =>
                setForm((f) => ({ ...(f as any), [`course${i}_marks`]: +e.target.value } as any))
              }
              required
            />
          </div>
        ))}

        <div className="row">
          <label>Study Hours/Week</label>
          <input
            type="number"
            step="0.1"
            value={form.studyHours}
            onChange={(e) => setForm((f) => ({ ...f, studyHours: +e.target.value }))}
            required
          />
        </div>
        <div className="row">
          <label>Total Credit Hours Studied</label>
          <input
            type="number"
            step="1"
            value={form.totalcredithours}
            onChange={(e) => setForm((f) => ({ ...f, totalcredithours: +e.target.value }))}
            required
          />
        </div>
        <div className="row">
          <label>Previous CGPA</label>
          <input
            type="number"
            min="0"
            max="4"
            step="0.01"
            value={form.previousCGPA}
            onChange={(e) => setForm((f) => ({ ...f, previousCGPA: +e.target.value }))}
            required
          />
        </div>
        <div className="row">
          <label>Current CGPA</label>
          <input
            type="number"
            min="0"
            max="4"
            step="0.01"
            value={form.currentCGPA}
            onChange={(e) => setForm((f) => ({ ...f, currentCGPA: +e.target.value }))}
            required
          />
        </div>

        <div className="row">
          <button className="btn" disabled={busy} type="submit">
            {busy ? "Predicting..." : "Predict"}
          </button>
        </div>
        {err && <div className="alert danger">{err}</div>}
      </form>

      {result && (
        <div className="card" style={{ marginTop: "1rem" }}>
          <h3>Result</h3>
          <p>
            <strong>Registration #:</strong> {result.reg_no}
          </p>
          <p>
            <strong>Predicted Next Semester CGPA:</strong>{" "}
            {result.pred_next_semester_CGPA.toFixed(2)}
          </p>
          <p>
            <strong>Predicted Recommendation:</strong> {result.pred_recommendation}
          </p>
          <h4>Class Probabilities</h4>
          <table className="table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Probability</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(result.probabilities).map(([k, v]) => (
                <tr key={k}>
                  <td>{k}</td>
                  <td>{(v * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
