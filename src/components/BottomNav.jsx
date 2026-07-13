import Icon from "./Icon";

const NAV_ITEMS = [
  { key: "home", label: "Inicio", icon: "home" },
  { key: "vehiculos", label: "Vehículos", icon: "garage" },
  { key: "talleres", label: "Talleres", icon: "handyman" },
  { key: "cuenta", label: "Cuenta", icon: "person" },
];

export default function BottomNav({ tab, onChange, alertCount }) {
  return (
    <div
      style={{
        flex: "none", height: 80, display: "flex", alignItems: "stretch",
        background: "var(--sc-nav)", padding: "12px 4px 0", borderTop: "1px solid var(--outline-var)",
      }}
    >
      {NAV_ITEMS.map((n) => {
        const active = tab === n.key;
        const badge = n.key === "home" && alertCount > 0 ? alertCount : 0;
        return (
          <button
            key={n.key}
            onClick={() => onChange(n.key)}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, border: "none", background: "transparent", cursor: "pointer", padding: 0 }}
          >
            <div
              style={{
                position: "relative", width: 64, height: 32, borderRadius: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: active ? "var(--on-secondary-container)" : "var(--on-surface-var)",
                background: active ? "var(--secondary-container)" : "transparent",
                transition: "background .18s",
              }}
            >
              <Icon name={n.icon} size={24} fill={active} />
              {badge > 0 && (
                <span
                  style={{
                    position: "absolute", top: 2, right: 12, minWidth: 15, height: 15, padding: "0 4px",
                    borderRadius: 8, background: "var(--danger-solid)", color: "#fff", fontSize: 9, fontWeight: 700,
                    display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid var(--sc-nav)",
                  }}
                >
                  {badge}
                </span>
              )}
            </div>
            <span style={{ fontSize: 12, fontWeight: active ? 600 : 500, color: active ? "var(--on-surface)" : "var(--on-surface-var)" }}>
              {n.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
