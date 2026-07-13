import { useAppState, useAppDispatch } from "../state/AppContext";
import FloatingField from "../components/FloatingField";
import Icon from "../components/Icon";

export default function Login() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const login = () => dispatch({ type: "LOGIN" });

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "8px 28px 32px", display: "flex", flexDirection: "column", animation: "mcFade .3s ease" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26, minHeight: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, marginBottom: 6 }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: "var(--primary)", color: "var(--on-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="two_wheeler" size={34} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.01em", color: "var(--on-surface)" }}>PredicMotor</div>
            <div style={{ fontSize: 13, color: "var(--on-surface-var)", marginTop: 3 }}>Mantenimiento predictivo</div>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 22, fontWeight: 500, color: "var(--on-surface)" }}>Bienvenido de vuelta</div>
          <div style={{ fontSize: 14, color: "var(--on-surface-var)", marginTop: 4 }}>Inicia sesión para revisar tus vehículos</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <FloatingField
            label="Correo electrónico"
            value={state.email}
            onChange={(v) => dispatch({ type: "SET_EMAIL", value: v })}
            inputMode="email"
          />
          <FloatingField
            label="Contraseña"
            value={state.password}
            onChange={(v) => dispatch({ type: "SET_PASSWORD", value: v })}
            type={state.showPass ? "text" : "password"}
            rightAdornment={
              <button
                onClick={() => dispatch({ type: "TOGGLE_SHOW_PASS" })}
                style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", width: 36, height: 36, borderRadius: "50%", border: "none", background: "transparent", color: "var(--on-surface-var)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Icon name={state.showPass ? "visibility_off" : "visibility"} size={22} />
              </button>
            }
          />
        </div>

        <div style={{ textAlign: "right", marginTop: -8 }}>
          <button style={{ border: "none", background: "transparent", color: "var(--primary)", fontSize: 13, fontWeight: 600, cursor: "pointer", padding: "6px 4px" }}>
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <button
          onClick={login}
          style={{ height: 52, border: "none", borderRadius: 26, background: "var(--primary)", color: "var(--on-primary)", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%" }}
        >
          Iniciar sesión
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ flex: 1, height: 1, background: "var(--outline-var)" }} />
          <span style={{ fontSize: 12, color: "var(--on-surface-var)" }}>o</span>
          <div style={{ flex: 1, height: 1, background: "var(--outline-var)" }} />
        </div>

        <div style={{ textAlign: "center", fontSize: 14, color: "var(--on-surface-var)" }}>
          ¿No tienes cuenta?{" "}
          <button onClick={login} style={{ border: "none", background: "transparent", color: "var(--primary)", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: 0 }}>
            Crear cuenta
          </button>
        </div>
      </div>
      <div style={{ textAlign: "center", fontSize: 11, color: "var(--on-surface-var)", opacity: 0.7, marginTop: 20 }}>
        Demo · ningún dato real se guarda
      </div>
    </div>
  );
}
