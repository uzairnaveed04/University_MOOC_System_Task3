export default function Dashboard(){
  return (
    <>
      <h1>Dashboard</h1>
      <p className="muted">Welcome to the MOOC University Students Prediction System.</p>

      <div className="grid">
        <div className="card">
          <h3>Model</h3>
          <p>Hybrid DL based CNN+LSTM Model v1.1</p>
          <p><strong>91.5% Accuracy</strong></p>
        </div>
        <div className="card">
          <h3>Single Prediction</h3>
          <p>Predict next semester CGPA & risk for a single student.</p>
          <a className="btn" href="/single">Open</a>
        </div>
        <div className="card">
          <h3>Batch Processing</h3>
          <p>Upload CSV and run predictions in bulk.</p>
          <a className="btn" href="/batch">Open</a>
        </div>
        <div className="card">
          <h3>Analytics</h3>
          <p>Risk distribution, GPA distribution, factor analysis.</p>
          <a className="btn" href="/analytics">Open</a>
        </div>
      </div>
    </>
  )
}
