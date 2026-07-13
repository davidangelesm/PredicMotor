import Icon from "../components/Icon";
import Sheet from "../components/Sheet";
import { useAppState, useAppDispatch } from "../state/AppContext";
import { getVehicle, getVehicleComponents, getEstKm } from "../lib/selectors";
import { componentIconName } from "../lib/icons";
import { fmt } from "../lib/maintenance";

export default function ComponentSheet() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  if (!state.detailId) return null;

  const v = getVehicle(state, state.detailId);
  const c = getVehicleComponents(state, state.detailId).find((x) => x.key === state.detailKey);
  const est = getEstKm(state, state.detailId);
  const close = () => dispatch({ type: "CLOSE_DETAIL" });

  return (
    <Sheet onClose={close} zIndex={40} maxHeight="80%">
      <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 20 }}>
        <div style={{ width: 50, height: 50, flex: "none", borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center", background: `var(--${c.status}-bg)`, color: `var(--${c.status})` }}>
          <Icon name={componentIconName(c.icon)} size={22} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: "var(--on-surface)" }}>{c.name}</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--on-surface-var)" }}>{v.name}</div>
        </div>
        <button
          onClick={close}
          style={{ width: 40, height: 40, flex: "none", borderRadius: "50%", border: "none", background: "var(--sc-high)", color: "var(--on-surface-var)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "13px 15px", borderRadius: 16, background: `var(--${c.status}-bg)`, marginBottom: 16 }}>
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: `var(--${c.status})` }} />
        <span style={{ fontWeight: 600, fontSize: 14, color: `var(--${c.status})` }}>{c.statusText}</span>
        <span className="mono" style={{ marginLeft: "auto", fontSize: 13, color: "var(--on-surface2)" }}>{c.remainFull}</span>
      </div>

      <div style={{ height: 8, background: "var(--track)", borderRadius: 99, overflow: "hidden", marginBottom: 20 }}>
        <div style={{ height: "100%", borderRadius: 99, background: `var(--${c.status})`, width: c.pct }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "var(--outline-var)", borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", background: "var(--sc-low)" }}>
          <span style={{ fontSize: 12.5, color: "var(--on-surface-var)" }}>Intervalo recomendado</span>
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--on-surface)", textAlign: "right" }}>{c.interval}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", background: "var(--sc-low)" }}>
          <span style={{ fontSize: 12.5, color: "var(--on-surface-var)" }}>Último cambio</span>
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--on-surface)" }}>{c.lastLabel}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", background: "var(--sc-low)" }}>
          <span style={{ fontSize: 12.5, color: "var(--on-surface-var)" }}>Próximo estimado</span>
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 600, color: `var(--${c.status})` }}>{c.nextLabel}</span>
        </div>
      </div>

      {c.note && (
        <div style={{ display: "flex", gap: 10, padding: "13px 15px", borderRadius: 16, background: "var(--sc-tertiary)", marginBottom: 18 }}>
          <span style={{ color: "var(--primary-ink)", flex: "none", display: "flex" }}>
            <Icon name="info" size={20} />
          </span>
          <span style={{ fontSize: 12.5, lineHeight: 1.5, color: "var(--on-surface2)" }}>{c.note}</span>
        </div>
      )}

      <button
        onClick={() => dispatch({ type: "REGISTER_CHANGE", id: state.detailId, key: state.detailKey })}
        style={{ width: "100%", height: 52, border: "none", borderRadius: 26, background: "var(--primary)", color: "var(--on-primary)", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
      >
        Registrar cambio hoy
      </button>
      <div style={{ textAlign: "center", fontSize: 11, color: "var(--on-surface-var)", marginTop: 9 }}>Marca el servicio como hecho a {fmt(est)} km</div>
    </Sheet>
  );
}
