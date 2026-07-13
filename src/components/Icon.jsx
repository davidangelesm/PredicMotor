export default function Icon({ name, size = 24, fill = false, style }) {
  return (
    <span
      className="material-symbols-outlined"
      style={{
        fontSize: size + "px",
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
        display: "inline-block",
        lineHeight: 1,
        ...style,
      }}
    >
      {name}
    </span>
  );
}
