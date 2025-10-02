import { Link, useLocation } from "react-router-dom"
import ModelBadges from "./ModelBadges"

export default function Header(){
  const loc = useLocation()
  return (
    <nav className="topnav">
      <div className="brand">MOOC University Students Prediction System</div>
      <ul>
        <li><Link to="/dashboard" className={loc.pathname==="/dashboard"?"active":""}>Dashboard</Link></li>
        <li><Link to="/single" className={loc.pathname==="/single"?"active":""}>Single Prediction</Link></li>
        <li><Link to="/batch" className={loc.pathname==="/batch"?"active":""}>Batch Processing</Link></li>
        <li><Link to="/analytics" className={loc.pathname==="/analytics"?"active":""}>Analytics</Link></li>
      </ul>
      <ModelBadges/>
    </nav>
  )
}
