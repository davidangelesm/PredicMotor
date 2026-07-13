import Icon from "../components/Icon";
import HealthRing from "../components/HealthRing";
import { useAppState, useAppDispatch } from "../state/AppContext";
import { getOverallHealth, getAllAlerts, getVehicleHealth } from "../lib/selectors";
import { componentIconName, vehicleIconName } from "../lib/icons";
import { TODAY } from "../lib/today";

const DATE_FMT = new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long" });

export default function Home() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const overall = getOverallHealth(state);
  const alerts = getAllAlerts(state).slice(0, 3);
  const dateLabel = DATE_FMT.format(TODAY);

  const openVehicle = (id) => dispatch({ type: "OPEN_VEHICLE", id });
  const openAlert = (a) => {
    dispatch({ type: "OPEN_VEHICLE", id: a.vehId });
    setTimeout(() => dispatch({ type: "OPEN_DETAIL", id: a.vehId, key: a.comp.key }), 140);
  };

  return (
    <div style={{ animation: "mcFade .3s ease" }}>
      <div style={{ margin: "6px 2px 16px" }}>
        <div style={{ fontSize: 24, fontWeight: 500, color: "var(--on-surface)" }}>Hola, {state.account.name.split(" ")[0]}</div>
        <div style={{ fontSize: 13, color: "var(--on-surface-var)", marginTop: 2 }}>{dateLabel}</div>
      </div>

      <div style={{ background: "var(--primary-container)", borderRadius: 28, padding: 22, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <HealthRing pct={overall.pct} status={overall.worst} size={84} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--on-primary-container)", opacity: 0.85 }}>SALUD GENERAL</div>
            <div style={{ fontSize: 14, color: "var(--on-primary-container)", marginTop: 5, lineHeight: 1.4 }}>
              {overall.alertCount > 0
                ? `${state.vehicles.length} vehículos · ${overall.alertCount} necesitan atención`
                : `${state.vehicles.length} vehículos · todo en orden`}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
          <div style={{ flex: 1, background: "var(--pc-tile)", borderRadius: 16, padding: "11px 12px", textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 19, fontWeight: 600, color: "var(--ok)" }}>{overall.nOk}</div>
            <div style={{ fontSize: 11, color: "var(--on-primary-container)", opacity: 0.8, marginTop: 1 }}>al día</div>
          </div>
          <div style={{ flex: 1, background: "var(--pc-tile)", borderRadius: 16, padding: "11px 12px", textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 19, fontWeight: 600, color: "var(--warn)" }}>{overall.nWarn}</div>
            <div style={{ fontSize: 11, color: "var(--on-primary-container)", opacity: 0.8, marginTop: 1 }}>próximo</div>
          </div>
          <div style={{ flex: 1, background: "var(--pc-tile)", borderRadius: 16, padding: "11px 12px", textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 19, fontWeight: 600, color: "var(--danger)" }}>{overall.nBad}</div>
            <div style={{ fontSize: 11, color: "var(--on-primary-container)", opacity: 0.8, marginTop: 1 }}>vencido</div>
          </div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "8px 4px 10px" }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: "var(--on-surface)" }}>Requiere atención</span>
            <button onClick={() => dispatch({ type: "SET_TAB", tab: "vehiculos" })} style={{ border: "none", background: "transparent", color: "var(--primary)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Ver todo
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {alerts.map((a) => (
              <button
                key={a.vehId + a.comp.key}
                onClick={() => openAlert(a)}
                style={{ display: "flex", alignItems: "center", gap: 13, textAlign: "left", background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 18, padding: "13px 14px", cursor: "pointer", width: "100%" }}
              >
                <div style={{ width: 42, height: 42, flex: "none", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: `var(--${a.comp.status}-bg)`, color: `var(--${a.comp.status})` }}>
                  <Icon name={componentIconName(a.comp.icon)} size={22} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--on-surface)", lineHeight: 1.25 }}>
                    {a.vehName}: {a.comp.name.toLowerCase()}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--on-surface-var)", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {a.comp.remainFull} · {a.comp.interval}
                  </div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, fontFamily: "'Roboto Mono'", color: `var(--${a.comp.status})`, background: `var(--${a.comp.status}-bg)`, padding: "4px 9px", borderRadius: 20, flex: "none" }}>
                  {a.comp.remainMain === "Vencido" ? "Vencido" : a.comp.remainMain + (a.comp.remainSub.includes("km") ? " km" : "")}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "18px 4px 10px" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: "var(--on-surface)" }}>Tus vehículos</span>
        <span className="mono" style={{ fontSize: 12, color: "var(--on-surface-var)" }}>{state.vehicles.length} en tu garaje</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {state.order.map((id) => {
          const v = state.vehicles.find((x) => x.id === id);
          const h = getVehicleHealth(state, id);
          const statusText = h.worst === "ok" ? "Todo al día" : h.nBad > 0 ? `${h.nBad} vencido${h.nBad > 1 ? "s" : ""}` : `${h.nWarn} por vencer`;
          return (
            <button
              key={id}
              onClick={() => openVehicle(id)}
              style={{ display: "flex", alignItems: "center", gap: 14, textAlign: "left", background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 20, padding: 15, cursor: "pointer", width: "100%" }}
            >
              <div style={{ width: 46, height: 46, flex: "none", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--sc-high)", color: "var(--on-surface)" }}>
                <Icon name={vehicleIconName(v)} size={24} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "var(--on-surface)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.name}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: `var(--${h.worst})`, flex: "none" }} />
                  <span style={{ fontSize: 12, fontWeight: 500, color: `var(--${h.worst})` }}>{statusText}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--on-surface-var)" }}>· {v.typeShort}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 2, color: "var(--on-surface-var)", flex: "none" }}>
                <Icon name="chevron_right" size={22} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
