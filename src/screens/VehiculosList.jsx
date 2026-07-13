import Icon from "../components/Icon";
import HealthRing from "../components/HealthRing";
import { useAppState, useAppDispatch } from "../state/AppContext";
import { getVehicleHealth } from "../lib/selectors";
import { vehicleIconName } from "../lib/icons";

export default function VehiculosList() {
  const state = useAppState();
  const dispatch = useAppDispatch();

  return (
    <div style={{ animation: "mcFade .3s ease" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {state.order.map((id) => {
          const v = state.vehicles.find((x) => x.id === id);
          const h = getVehicleHealth(state, id);
          return (
            <button
              key={id}
              onClick={() => dispatch({ type: "OPEN_VEHICLE", id })}
              style={{ display: "flex", alignItems: "center", gap: 16, textAlign: "left", background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 24, padding: 17, cursor: "pointer", width: "100%" }}
            >
              <HealthRing pct={h.pct} status={h.worst} size={64} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--on-surface)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.name}</div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 5, padding: "3px 9px", borderRadius: 20, background: "var(--sc-high)" }}>
                  <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
                    <Icon name={vehicleIconName(v)} size={16} />
                  </span>
                  <span className="mono" style={{ fontSize: 11, fontWeight: 600, color: "var(--on-surface-var)" }}>{v.typeShort}</span>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
                  <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}><b style={{ color: "var(--ok)" }}>{h.nOk}</b> al día</span>
                  <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}><b style={{ color: "var(--warn)" }}>{h.nWarn}</b> próx.</span>
                  <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}><b style={{ color: "var(--danger)" }}>{h.nBad}</b> venc.</span>
                </div>
              </div>
              <div style={{ color: "var(--on-surface-var)", flex: "none" }}>
                <Icon name="chevron_right" size={22} />
              </div>
            </button>
          );
        })}
      </div>
      <div style={{ height: 80 }} />
    </div>
  );
}
