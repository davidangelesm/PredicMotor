import Icon from "../components/Icon";
import Sheet from "../components/Sheet";
import { useAppState, useAppDispatch } from "../state/AppContext";
import { getVehicle } from "../lib/selectors";

export default function UpdateKmSheet() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  if (!state.showKm) return null;

  const v = getVehicle(state, state.kmVehId);
  const close = () => dispatch({ type: "CLOSE_KM" });

  return (
    <Sheet onClose={close} zIndex={50}>
      <div style={{ fontSize: 19, fontWeight: 600, color: "var(--on-surface)", marginBottom: 3 }}>Actualizar kilometraje</div>
      <div style={{ fontSize: 12.5, color: "var(--on-surface-var)", marginBottom: 22 }}>{v.name} · registra tu odómetro real</div>

      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--on-surface-var)", marginBottom: 8 }}>Kilometraje (odómetro)</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--sc-high)", borderRadius: 14, padding: "0 16px", marginBottom: 16 }}>
        <input
          value={state.kmDraft}
          onChange={(e) => dispatch({ type: "SET_KM_DRAFT", value: e.target.value })}
          inputMode="numeric"
          style={{ flex: 1, background: "transparent", border: "none", color: "var(--on-surface)", fontFamily: "'Roboto Mono'", fontSize: 22, fontWeight: 600, padding: "15px 0" }}
        />
        <span style={{ color: "var(--on-surface-var)", fontSize: 13 }}>km</span>
      </div>

      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--on-surface-var)", marginBottom: 8 }}>Promedio de uso</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--sc-high)", borderRadius: 14, padding: "0 16px", marginBottom: 16 }}>
        <input
          value={state.perDraft}
          onChange={(e) => dispatch({ type: "SET_PER_DRAFT", value: e.target.value })}
          inputMode="numeric"
          style={{ flex: 1, background: "transparent", border: "none", color: "var(--on-surface)", fontFamily: "'Roboto Mono'", fontSize: 17, fontWeight: 600, padding: "14px 0" }}
        />
        <span style={{ color: "var(--on-surface-var)", fontSize: 13 }}>km / mes</span>
      </div>

      <div style={{ display: "flex", gap: 9, padding: "12px 14px", borderRadius: 14, background: "var(--sc-tertiary)", marginBottom: 22 }}>
        <span style={{ color: "var(--primary-ink)", flex: "none", display: "flex" }}>
          <Icon name="info" size={20} />
        </span>
        <span style={{ fontSize: 12, lineHeight: 1.5, color: "var(--on-surface2)" }}>
          Entre ingresos, PredicMotor estima tu km sumando <b style={{ color: "var(--on-surface)" }}>{state.perDraft} km/mes</b> para lanzar alertas proactivas.
        </span>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={close} style={{ flex: 1, height: 50, border: "1px solid var(--outline)", borderRadius: 25, background: "transparent", color: "var(--on-surface)", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          Cancelar
        </button>
        <button
          onClick={() => dispatch({ type: "SAVE_KM" })}
          style={{ flex: 1.5, height: 50, border: "none", borderRadius: 25, background: "var(--primary)", color: "var(--on-primary)", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
        >
          Guardar
        </button>
      </div>
    </Sheet>
  );
}
