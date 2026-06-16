export default function CustomerCard({ customer, isActive, onClick }) {
  const avatarColors = {
    RK: { bg: "#dbeafe", text: "#1e40af" },
    PN: { bg: "#fce7f3", text: "#9d174d" },
    AS: { bg: "#fef3c7", text: "#92400e" },
  };
  const col = avatarColors[customer.initials] || { bg: "#e5e7eb", text: "#374151" };

  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        border: isActive ? "2px solid #1a3c6e" : "1px solid #e5e7eb",
        borderRadius: 12,
        padding: "14px",
        cursor: "pointer",
        transition: "border-color 0.15s",
        userSelect: "none",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: col.bg,
          color: col.text,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600,
          fontSize: 13,
          marginBottom: 8,
        }}
      >
        {customer.initials}
      </div>
      <div style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>{customer.name}</div>
      <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>
        {customer.age} · {customer.city}
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 8,
          fontSize: 11,
          padding: "3px 9px",
          borderRadius: 20,
          background: "#f0fdf4",
          color: "#166534",
          fontWeight: 500,
        }}
      >
        {customer.eventEmoji} {customer.event}
      </div>
    </div>
  );
}
