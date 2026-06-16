import { useState } from "react";

const statusColor = { green: "#16a34a", amber: "#d97706", red: "#dc2626" };

export default function NudgePanel({ customer }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function generateNudge() {
    setLoading(true);
    setResult(null);
    setError(null);

    const prompt = `You are SBI LifePulse, an agentic AI engine for State Bank of India's Digital Engagement initiative.

Customer context: ${customer.context}

Your task: Analyse this customer's financial behaviour and detected life event signals. Generate ONE highly specific, empathetic, and actionable engagement nudge that SBI should proactively send this customer RIGHT NOW.

Format your response EXACTLY as:
INSIGHT: (1 sentence — what pattern/life event you detected)
NUDGE: (the actual message SBI would send — conversational, personalised, 2-3 sentences max)
ACTION: (the specific SBI product or feature to offer)
IMPACT: (why this benefits both customer and SBI — 1 sentence)

Be specific to this customer's exact numbers and situation. Do not be generic.`;

    try {
      const res = await fetch("/api/openrouter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "anthropic/claude-sonnet-4-5",
          max_tokens: 600,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error?.message || "API error");
      }

      const data = await res.json();
      const text = data.choices?.[0]?.message?.content || "";

      const parsed = {};
      ["INSIGHT", "NUDGE", "ACTION", "IMPACT"].forEach((key) => {
        const match = text.match(new RegExp(`${key}:\\s*(.+?)(?=\\n[A-Z]+:|$)`, "s"));
        if (match) parsed[key] = match[1].trim();
      });

      setResult(parsed);
    } catch (e) {
      setError(e.message || "Could not connect. Check your API key in .env");
    }
    setLoading(false);
  }

  const sectionColors = {
    INSIGHT: { border: "#1d4ed8", label: "#1d4ed8" },
    NUDGE: "#1a3c6e",
    ACTION: "#166534",
    IMPACT: "#92400e",
  };

  return (
    <div>
      {/* Metrics */}
      <p style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
        Financial profile
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        {customer.metrics.map((m, i) => (
          <div key={i} style={{ background: "#f9fafb", borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{m.label}</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#111", margin: "2px 0" }}>{m.value}</div>
            <div style={{ fontSize: 11, color: "#9ca3af" }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Signals */}
      <p style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
        Detected signals
      </p>
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: "4px 12px", marginBottom: 16 }}>
        {customer.behaviors.map((b, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 0",
              borderBottom: i < customer.behaviors.length - 1 ? "1px solid #f3f4f6" : "none",
              fontSize: 13,
              color: "#374151",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: statusColor[b.status], flexShrink: 0 }} />
            {b.text}
          </div>
        ))}
      </div>

      {/* AI Engine */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div style={{ width: 32, height: 32, background: "#1a3c6e", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 16 }}>✦</span>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>LifePulse AI Engine</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>Generates proactive engagement nudges</div>
          </div>
        </div>

        <button
          onClick={generateNudge}
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            background: loading ? "#93a3b8" : "#1a3c6e",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 500,
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: 14,
            transition: "background 0.15s",
          }}
        >
          {loading ? "Analysing signals..." : "✦ Generate engagement nudge"}
        </button>

        {!result && !error && !loading && (
          <p style={{ fontSize: 13, color: "#9ca3af", textAlign: "center" }}>
            Click above to generate a personalised AI nudge for this customer.
          </p>
        )}

        {error && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#dc2626" }}>
            ⚠ {error}
          </div>
        )}

        {result && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["INSIGHT", "NUDGE", "ACTION", "IMPACT"].map((key) =>
              result[key] ? (
                <div
                  key={key}
                  style={{
                    background: "#f8fafc",
                    borderLeft: `3px solid ${typeof sectionColors[key] === "string" ? sectionColors[key] : sectionColors[key].border}`,
                    borderRadius: "0 8px 8px 0",
                    padding: "10px 14px",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: typeof sectionColors[key] === "string" ? sectionColors[key] : sectionColors[key].label, letterSpacing: "0.05em", marginBottom: 4 }}>
                    {key}
                  </div>
                  <div style={{ fontSize: 13, color: "#1f2937", lineHeight: 1.6 }}>{result[key]}</div>
                </div>
              ) : null
            )}
          </div>
        )}
      </div>
    </div>
  );
}
