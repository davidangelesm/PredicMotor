export default function HealthRing({ pct, status, size = 64 }) {
  const inner = size - 22;
  const deg = Math.round((pct / 100) * 360);
  return (
    <div
      style={{
        width: size, height: size, flex: "none", borderRadius: "50%",
        background: `conic-gradient(var(--${status}) ${deg}deg, var(--track) ${deg}deg)`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      <div
        style={{
          width: inner, height: inner, borderRadius: "50%", background: "var(--ring-center)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        }}
      >
        <div className="mono" style={{ fontSize: (size > 60 ? 18 : 15) + "px", fontWeight: 600, color: "var(--on-surface)", lineHeight: 1 }}>
          {pct}%
        </div>
      </div>
    </div>
  );
}
