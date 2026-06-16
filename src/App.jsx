import { useState } from "react";
import { customers } from "./data/customers";
import CustomerCard from "./components/CustomerCard";
import NudgePanel from "./components/NudgePanel";

export default function App() {
  const [selected, setSelected] = useState(0);

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#1a3c6e", padding: "14px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ background: "#fff", borderRadius: 8, padding: "4px 10px", fontWeight: 700, fontSize: 13, color: "#1a3c6e", letterSpacing: 1 }}>
          SBI
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>LifePulse</div>
          <div style={{ color: "#93c5fd", fontSize: 11 }}>Agentic AI · Digital Engagement · GFF 2026</div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px", display: "grid", gridTemplateColumns: "280px 1fr", gap: 20, alignItems: "start" }}>
        {/* Left — customer list */}
        <div>
          <p style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>
            Customers
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {customers.map((c, i) => (
              <CustomerCard key={c.id} customer={c} isActive={selected === i} onClick={() => setSelected(i)} />
            ))}
          </div>

          <div style={{ marginTop: 20, background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1d4ed8", marginBottom: 4 }}>How it works</div>
            <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.6 }}>
              LifePulse monitors customer financial behaviour and life events in real-time, then uses Agentic AI to generate proactive, personalised engagement nudges — not generic notifications.
            </div>
          </div>
        </div>

        {/* Right — profile + AI */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #f3f4f6" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#dbeafe", color: "#1e40af", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>
              {customers[selected].initials}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16, color: "#111" }}>{customers[selected].name}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>{customers[selected].age} years · {customers[selected].city}</div>
            </div>
            <div style={{ marginLeft: "auto", background: "#f0fdf4", color: "#166534", fontSize: 12, fontWeight: 500, padding: "4px 12px", borderRadius: 20 }}>
              {customers[selected].eventEmoji} {customers[selected].event}
            </div>
          </div>

          <NudgePanel key={selected} customer={customers[selected]} />
        </div>
      </div>
    </div>
  );
}
