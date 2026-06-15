import { useState } from "react";
import SqueezeApp from "./SqueezeApp.jsx";
import RegimeApp from "./RegimeApp.jsx";

export default function App() {
  const [page, setPage] = useState(null);

  if (page === "squeeze") return <SqueezeApp onBack={() => setPage(null)} />;
  if (page === "regime") return <RegimeApp onBack={() => setPage(null)} />;

  return (
    <div style={{ minHeight: "100vh", background: "#090D18", color: "#DCE8F5",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "monospace", gap: 20 }}>
      <h1>Select a dashboard</h1>
      <button onClick={() => setPage("squeeze")} style={btnStyle}>Short Squeeze Backtest</button>
      <button onClick={() => setPage("regime")} style={btnStyle}>Regime Detection Backtest</button>
    </div>
  );
}

const btnStyle = {
  padding: "14px 28px", fontSize: 14, fontFamily: "monospace", fontWeight: 700,
  background: "#00E5A0", color: "#000", border: "none", borderRadius: 8, cursor: "pointer",
};