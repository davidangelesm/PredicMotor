import Icon from "./Icon";

export default function TopAppBar({ title, showBack, onBack, isBrand, isLight, onToggleTheme, alertCount }) {
  return (
    <div
      style={{
        flex: "none", position: "sticky", top: 0, zIndex: 5, height: 60,
        display: "flex", alignItems: "center", gap: 6, padding: "0 6px 0 14px",
        background: "var(--sc-header)", backdropFilter: "blur(12px)",
      }}
    >
      {showBack && (
        <button
          onClick={onBack}
          aria-label="Volver"
          style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: "transparent", color: "var(--on-surface)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
        >
          <Icon name="arrow_back" size={24} />
        </button>
      )}
      {isBrand && (
        <div style={{ width: 34, height: 34, marginLeft: 6, borderRadius: 11, background: "var(--primary)", color: "var(--on-primary)", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
          <Icon name="two_wheeler" size={20} />
        </div>
      )}
      <span style={{ flex: 1, fontSize: 21, fontWeight: 600, letterSpacing: "-.01em", color: "var(--on-surface)", paddingLeft: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {title}
      </span>
      <button
        onClick={onToggleTheme}
        title="Cambiar tema"
        style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: "transparent", color: "var(--on-surface-var)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
      >
        <Icon name={isLight ? "dark_mode" : "light_mode"} size={22} />
      </button>
      {isBrand && (
        <button
          title="Notificaciones"
          style={{ position: "relative", width: 44, height: 44, borderRadius: "50%", border: "none", background: "transparent", color: "var(--on-surface-var)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
        >
          <Icon name="notifications" size={24} />
          {alertCount > 0 && (
            <span
              style={{
                position: "absolute", top: 9, right: 9, minWidth: 16, height: 16, padding: "0 4px",
                borderRadius: 8, background: "var(--danger-solid)", color: "#fff", fontSize: 10, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid var(--sc-header)",
              }}
            >
              {alertCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
