import Icon from "../components/Icon";
import Switch from "../components/Switch";
import { useAppState, useAppDispatch } from "../state/AppContext";

export default function Cuenta() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const isLight = state.theme === "light";

  return (
    <div style={{ animation: "mcFade .3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 15, background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 24, padding: 18, margin: "4px 0 16px" }}>
        <div style={{ width: 58, height: 58, flex: "none", borderRadius: "50%", background: "var(--primary)", color: "var(--on-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 600 }}>
          {state.account.initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: "var(--on-surface)" }}>{state.account.name}</div>
          <div style={{ fontSize: 13, color: "var(--on-surface-var)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{state.account.email}</div>
        </div>
        <button style={{ flex: "none", width: 40, height: 40, borderRadius: "50%", border: "1px solid var(--outline)", background: "transparent", color: "var(--on-surface-var)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <Icon name="edit" size={20} />
        </button>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".05em", color: "var(--on-surface-var)", margin: "14px 6px 8px" }}>PREFERENCIAS</div>
      <div style={{ background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 20, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px", borderBottom: "1px solid var(--outline-var)" }}>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="dark_mode" size={22} />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--on-surface)" }}>Tema oscuro</span>
          <Switch on={!isLight} onClick={() => dispatch({ type: "TOGGLE_THEME" })} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px", borderBottom: "1px solid var(--outline-var)" }}>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="notifications" size={22} />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--on-surface)" }}>Notificaciones</span>
          <Switch on={state.notif} onClick={() => dispatch({ type: "TOGGLE_NOTIF" })} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px" }}>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="straighten" size={22} />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--on-surface)" }}>Unidades</span>
          <span className="mono" style={{ fontSize: 13, color: "var(--on-surface-var)" }}>kilómetros</span>
        </div>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".05em", color: "var(--on-surface-var)", margin: "20px 6px 8px" }}>CUENTA</div>
      <div style={{ background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 20, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px", borderBottom: "1px solid var(--outline-var)" }}>
          <span style={{ color: "var(--primary-ink)", display: "flex" }}>
            <Icon name="workspace_premium" size={22} fill />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, color: "var(--on-surface)" }}>PredicMotor Pro</div>
            <div style={{ fontSize: 12, color: "var(--on-surface-var)" }}>Predicción avanzada y más vehículos</div>
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, color: "var(--on-primary-container)", background: "var(--primary-container)", padding: "4px 10px", borderRadius: 20 }}>MEJORAR</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px" }}>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="credit_card" size={22} />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--on-surface)" }}>Métodos de pago</span>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="chevron_right" size={22} />
          </span>
        </div>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".05em", color: "var(--on-surface-var)", margin: "20px 6px 8px" }}>SOPORTE</div>
      <div style={{ background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 20, overflow: "hidden", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px", borderBottom: "1px solid var(--outline-var)" }}>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="help" size={22} />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--on-surface)" }}>Ayuda</span>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="chevron_right" size={22} />
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 16px" }}>
          <span style={{ color: "var(--on-surface-var)", display: "flex" }}>
            <Icon name="info" size={20} />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--on-surface)" }}>Acerca de PredicMotor</span>
          <span className="mono" style={{ fontSize: 12, color: "var(--on-surface-var)" }}>v1.0</span>
        </div>
      </div>

      <button
        onClick={() => dispatch({ type: "LOGOUT" })}
        style={{ width: "100%", height: 50, border: "1px solid var(--outline)", borderRadius: 25, background: "transparent", color: "var(--danger)", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
      >
        <Icon name="logout" size={20} /> Cerrar sesión
      </button>
      <div style={{ height: 70 }} />
    </div>
  );
}
