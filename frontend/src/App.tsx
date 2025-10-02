import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import SinglePrediction from "./pages/SinglePrediction"
import BatchProcessing from "./pages/BatchProcessing"
import Analytics from "./pages/Analytics"
import Header from "./components/Header"

export default function App(){
  return (
    <>
      <Header/>
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/single" element={<SinglePrediction/>} />
          <Route path="/batch" element={<BatchProcessing/>} />
          <Route path="/analytics" element={<Analytics/>} />
          <Route path="*" element={
            <div className="card">
              <h2>Not found</h2>
              <p><Link to="/dashboard">Go to Dashboard</Link></p>
            </div>
          }/>
        </Routes>
      </main>
      <footer className="footer">
        © MOOC University Students Prediction System
      </footer>
    </>
  )
}
