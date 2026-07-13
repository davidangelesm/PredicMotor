import Icon from "../components/Icon";

const SHOPS = [
  { name: "Moto Perú Service", rating: "4.9", dist: "1.2 km", tags: ["Motos", "Cadena y transmisión", "Aceite JASO"], icon: "two_wheeler" },
  { name: "Tecnicentro Surco", rating: "4.7", dist: "2.8 km", tags: ["Autos", "Frenos", "Diagnóstico OBD-II"], icon: "build" },
  { name: "AutoElite Miraflores", rating: "4.8", dist: "3.5 km", tags: ["Híbridos", "Turbo", "Electrónica"], icon: "electric_car" },
  { name: "Lubricentro Los Olivos", rating: "4.5", dist: "5.1 km", tags: ["Cambio de aceite", "Filtros", "Refrigerante"], icon: "local_car_wash" },
];

export default function Talleres() {
  return (
    <div style={{ animation: "mcFade .3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 52, background: "var(--sc-high)", borderRadius: 26, padding: "0 18px", margin: "4px 0 14px" }}>
        <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
          <Icon name="search" size={22} />
        </span>
        <span style={{ fontSize: 14, color: "var(--on-surface-var)" }}>Buscar talleres cerca de ti</span>
      </div>
      <div
        style={{
          position: "relative", height: 150, borderRadius: 24, overflow: "hidden", marginBottom: 16,
          background: "repeating-linear-gradient(45deg,var(--sc-high),var(--sc-high) 11px,var(--sc) 11px,var(--sc) 22px)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "var(--on-surface-var)" }}>
          <Icon name="map" size={30} />
          <span className="mono" style={{ fontSize: 11 }}>mapa · talleres cercanos</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {SHOPS.map((s) => (
          <div key={s.name} style={{ background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 22, padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
              <div style={{ width: 48, height: 48, flex: "none", borderRadius: 14, background: "var(--sc-high)", color: "var(--primary-ink)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={24} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--on-surface)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 600, color: "var(--warn)" }}>
                    <Icon name="star" size={15} fill /> {s.rating}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 12, color: "var(--on-surface-var)" }}>
                    <Icon name="near_me" size={15} /> {s.dist}
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "12px 0" }}>
              {s.tags.map((t) => (
                <span key={t} style={{ fontSize: 11, fontWeight: 500, color: "var(--on-surface-var)", background: "var(--sc-high)", padding: "4px 10px", borderRadius: 20 }}>
                  {t}
                </span>
              ))}
            </div>
            <button style={{ width: "100%", height: 42, border: "none", borderRadius: 21, background: "var(--secondary-container)", color: "var(--on-secondary-container)", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
              <Icon name="event" size={19} /> Agendar cita
            </button>
          </div>
        ))}
      </div>
      <div style={{ height: 70 }} />
    </div>
  );
}
