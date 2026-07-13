export default function Sheet({ onClose, zIndex = 50, maxHeight, children }) {
  return (
    <div
      onClick={onClose}
      style={{ position: "absolute", inset: 0, zIndex, background: "var(--scrim)", animation: "mcScrim .2s ease", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--sc-highest)", borderRadius: "28px 28px 46px 46px", padding: "12px 22px 26px",
          maxHeight, overflowY: maxHeight ? "auto" : undefined,
          animation: "mcSheet .28s cubic-bezier(.2,.8,.2,1)",
        }}
      >
        <div style={{ width: 34, height: 4, borderRadius: 2, background: "var(--outline)", margin: "0 auto 18px" }} />
        {children}
      </div>
    </div>
  );
}
