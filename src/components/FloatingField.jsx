import { useState } from "react";

export default function FloatingField({ label, value, onChange, type = "text", inputMode, rightAdornment }) {
  const [focused, setFocused] = useState(false);
  const floated = focused || (value && value.length > 0);
  const color = focused ? "var(--primary)" : "var(--on-surface-var)";

  return (
    <div
      style={{
        position: "relative", height: 56,
        border: `${focused ? "2px" : "1px"} solid ${focused ? "var(--primary)" : "var(--outline)"}`,
        borderRadius: 10, padding: "0 16px", display: "flex", alignItems: "center",
        background: "transparent", transition: "border-color .15s",
      }}
    >
      <span
        style={
          floated
            ? { position: "absolute", left: 12, top: -9, fontSize: 12, color, background: "var(--surface)", padding: "0 5px", pointerEvents: "none", transition: "all .12s" }
            : { position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 16, color, pointerEvents: "none", transition: "all .12s" }
        }
      >
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        type={type}
        inputMode={inputMode}
        style={{ flex: 1, height: "100%", background: "transparent", border: "none", color: "var(--on-surface)", fontSize: 16, paddingRight: rightAdornment ? 36 : 0 }}
      />
      {rightAdornment}
    </div>
  );
}
