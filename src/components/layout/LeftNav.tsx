import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }: { isActive: boolean }) => ({
  display: "block",
  padding: "10px 12px",
  textDecoration: "none",
  color: isActive ? "white" : "#111",
  background: isActive ? "#111" : "transparent",
  borderRadius: 8,
  marginBottom: 6,
});

export default function LeftNav() {
  return (
    <div style={{ padding: 12, borderRight: "1px solid #e5e5e5" }}>
      <div style={{ fontWeight: 700, margin: "8px 8px 16px 8px" }}>Research Platform</div>
      <nav>
        <NavLink to="/chat" style={linkStyle}>Chat</NavLink>
        <NavLink to="/sources" style={linkStyle}>Sources</NavLink>
        <NavLink to="/hypotheses" style={linkStyle}>Hypotheses</NavLink>
        <NavLink to="/experiments" style={linkStyle}>Experiments</NavLink>
        <NavLink to="/runs" style={linkStyle}>Runs</NavLink>
        <NavLink to="/strategies" style={linkStyle}>Strategies</NavLink>
        <NavLink to="/live" style={linkStyle}>Live</NavLink>
        <NavLink to="/settings" style={linkStyle}>Settings</NavLink>
      </nav>
    </div>
  );
}
