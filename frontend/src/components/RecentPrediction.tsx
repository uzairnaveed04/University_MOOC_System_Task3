import { useEffect, useState } from "react";
import type { SingleResult } from "../types";

/**
 * Displays the most recent prediction from localStorage (saved by PredictionForm)
 * plus a compact history list.
 */
export default function RecentPrediction() {
  const [latest, setLatest] = useState<SingleResult | null>(null);
  const [history, setHistory] = useState<SingleResult[]>([]);

  useEffect(() => {
    const key = "mooc_recent_predictions";
    const items = JSON.parse(localStorage.getItem(key) || "[]");
    if (items.length) {
      setLatest(items[0]);
      setHistory(items.slice(1, 5)); // show a few more
    }
  }, []);

  if (!latest) {
    return (
      <div className="card">
        <h3>Recent Prediction</h3>
        <p className="muted">No predictions yet. Submit the form to see results here.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Recent Prediction</h3>
      <p><strong>Registration #:</strong> {latest.reg_no}</p>
      <p><strong>Predicted CGPA:</strong> {latest.pred_next_semester_CGPA.toFixed(2)}</p>
      <p><strong>Recommendation:</strong> {latest.pred_recommendation}</p>

      {history.length > 0 && (
        <>
          <h4 style={{ marginTop: "0.8rem" }}>History</h4>
          <div className="table small">
            <table className="table small">
              <thead>
                <tr><th>#</th><th>CGPA</th><th>Recommendation</th></tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{h.pred_next_semester_CGPA.toFixed(2)}</td>
                    <td>{h.pred_recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
