export default function Switch({ on, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      style={{
        position: "relative", width: 52, height: 32, flex: "none", borderRadius: 16,
        border: `2px solid ${on ? "var(--primary)" : "var(--outline)"}`,
        background: on ? "var(--primary)" : "transparent",
        cursor: "pointer", transition: "all .18s", padding: 0,
      }}
    >
      <span
        style={{
          position: "absolute", top: "50%", transform: "translateY(-50%)",
          left: on ? 24 : 6, width: on ? 22 : 14, height: on ? 22 : 14,
          borderRadius: "50%", background: on ? "var(--on-primary)" : "var(--outline)",
          transition: "all .18s", display: "block",
        }}
      />
    </button>
  );
}
