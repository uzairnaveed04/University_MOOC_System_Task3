import { NavLink } from "react-router-dom";

export default function Navigation() {
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? { textDecoration: "underline" } : undefined;

  return (
    <ul style={{ display: "flex", gap: "1rem", listStyle: "none", margin: 0, padding: 0 }}>
      <li><NavLink to="/dashboard" style={linkCls}>Dashboard</NavLink></li>
      <li><NavLink to="/single" style={linkCls}>Single Prediction</NavLink></li>
      <li><NavLink to="/batch" style={linkCls}>Batch Processing</NavLink></li>
      <li><NavLink to="/analytics" style={linkCls}>Analytics</NavLink></li>
    </ul>
  );
}
