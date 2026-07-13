import Icon from "../components/Icon";
import HealthRing from "../components/HealthRing";
import { useAppState, useAppDispatch } from "../state/AppContext";
import { getVehicle, getVehicleComponents, getVehicleHealth, getEstKm } from "../lib/selectors";
import { componentIconName, vehicleIconName } from "../lib/icons";
import { fmt } from "../lib/maintenance";

function tagColorVar(status) {
  return status === "primary" ? "var(--primary-ink)" : `var(--${status})`;
}
function tagBgVar(status) {
  return status === "primary" ? "var(--primary-bg)" : `var(--${status}-bg)`;
}

export default function VehicleDetail({ vehId }) {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const v = getVehicle(state, vehId);
  const h = getVehicleHealth(state, vehId);
  const comps = getVehicleComponents(state, vehId);
  const est = getEstKm(state, vehId);
  const rep = state.reported[vehId];
  const delta = est - rep.km;

  return (
    <div style={{ animation: "mcSlideX .28s ease" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, margin: "2px 2px 16px" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: "var(--sc-high)", marginBottom: 8 }}>
            <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
              <Icon name={vehicleIconName(v)} size={15} />
            </span>
            <span className="mono" style={{ fontSize: 11, fontWeight: 600, color: "var(--on-surface-var)" }}>{v.typeShort}</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="mono" style={{ fontSize: 30, fontWeight: 600, color: "var(--on-surface)" }}>{fmt(est)}</span>
            <span style={{ fontSize: 13, color: "var(--on-surface-var)" }}>km</span>
          </div>
          <div className="mono" style={{ fontSize: 11, color: "var(--on-surface-var)", marginTop: 4, maxWidth: 210, lineHeight: 1.4 }}>
            {delta > 0
              ? `+${fmt(delta)} km estimados desde ${fmt(rep.km)} · ${fmt(rep.per)} km/mes`
              : `Ingresado hoy · ${fmt(rep.per)} km/mes`}
          </div>
        </div>
        <button
          onClick={() => dispatch({ type: "OPEN_KM", id: vehId })}
          style={{ flex: "none", display: "inline-flex", alignItems: "center", gap: 6, height: 40, padding: "0 16px", border: "none", borderRadius: 20, background: "var(--primary)", color: "var(--on-primary)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
        >
          <Icon name="add" size={20} /> km
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 22, padding: 16, marginBottom: 12 }}>
        <HealthRing pct={h.pct} status={h.worst} size={72} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--on-surface)", marginBottom: 9 }}>Salud del vehículo</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--ok)" }} />
              <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--on-surface)" }}>{h.nOk}</span>
              <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}>al día</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--warn)" }} />
              <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--on-surface)" }}>{h.nWarn}</span>
              <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}>próximo</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--danger)" }} />
              <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--on-surface)" }}>{h.nBad}</span>
              <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}>vencido</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, background: "var(--sc-tertiary)", borderRadius: 22, padding: "15px 16px", marginBottom: 16 }}>
        <div style={{ width: 36, height: 36, flex: "none", borderRadius: 11, background: "var(--pc-tile2)", color: "var(--primary-ink)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="settings_suggest" size={22} />
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", color: "var(--primary-ink)", marginBottom: 4 }}>PERFIL DE TREN MOTRIZ</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.5, color: "var(--on-surface2)" }}>{v.profile}</div>
        </div>
      </div>

      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--on-surface)", margin: "4px 4px 10px" }}>Componentes</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {comps.map((c) => (
          <button
            key={c.key}
            onClick={() => dispatch({ type: "OPEN_DETAIL", id: vehId, key: c.key })}
            style={{ textAlign: "left", background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 20, padding: 15, cursor: "pointer", width: "100%" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 42, height: 42, flex: "none", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: `var(--${c.status}-bg)`, color: `var(--${c.status})` }}>
                <Icon name={componentIconName(c.icon)} size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--on-surface)" }}>{c.name}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--on-surface-var)", marginTop: 2 }}>{c.interval}</div>
              </div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: `var(--${c.status})`, background: `var(--${c.status}-bg)`, padding: "5px 10px", borderRadius: 20, flex: "none" }}>
                {c.statusText}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginBottom: 9 }}>
              <span className="mono" style={{ fontSize: 20, fontWeight: 600, color: "var(--on-surface)" }}>{c.remainMain}</span>
              <span style={{ fontSize: 11, color: "var(--on-surface-var)" }}>{c.remainSub}</span>
            </div>
            <div style={{ height: 6, background: "var(--track)", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 99, background: `var(--${c.status})`, width: c.pct }} />
            </div>
            {c.tag && (
              <div style={{ marginTop: 11, display: "inline-flex", alignItems: "center", gap: 5, fontSize: 10, fontWeight: 600, color: tagColorVar(c.tagStatus), background: tagBgVar(c.tagStatus), padding: "3px 9px", borderRadius: 20 }}>
                {c.tag}
              </div>
            )}
          </button>
        ))}
      </div>
      <div style={{ height: 70 }} />
    </div>
  );
}
