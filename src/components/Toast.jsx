import Icon from "./Icon";

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      style={{
        position: "absolute", left: 16, right: 16, bottom: 96, zIndex: 60,
        display: "flex", alignItems: "center", gap: 10,
        background: "var(--inverse-surface)", color: "var(--inverse-on)",
        borderRadius: 14, padding: "14px 18px",
        boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        animation: "mcToast 2.8s ease forwards",
      }}
    >
      <span style={{ color: "var(--inverse-primary)", display: "flex" }}>
        <Icon name="check_circle" size={20} fill />
      </span>
      <span style={{ fontSize: 13.5, fontWeight: 500 }}>{message}</span>
    </div>
  );
}
