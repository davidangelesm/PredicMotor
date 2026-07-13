import { useAppState, useAppDispatch } from "../state/AppContext";
import Login from "../screens/Login";
import Home from "../screens/Home";
import VehiculosList from "../screens/VehiculosList";
import VehicleDetail from "../screens/VehicleDetail";
import Talleres from "../screens/Talleres";
import Cuenta from "../screens/Cuenta";
import TopAppBar from "./TopAppBar";
import BottomNav from "./BottomNav";
import Icon from "./Icon";
import Toast from "./Toast";
import ComponentSheet from "../sheets/ComponentSheet";
import UpdateKmSheet from "../sheets/UpdateKmSheet";
import AddVehicleSheet from "../sheets/AddVehicleSheet";
import { getOverallHealth, getVehicle } from "../lib/selectors";

export default function AppShell() {
  const state = useAppState();
  const dispatch = useAppDispatch();

  if (!state.loggedIn) {
    return (
      <div className="app-shell">
        <div className="app-frame">
          <Login />
        </div>
      </div>
    );
  }

  const overall = getOverallHealth(state);
  const isVehList = state.tab === "vehiculos" && !state.openVehId;
  const isVehDetail = state.tab === "vehiculos" && !!state.openVehId;

  let bar;
  if (state.tab === "home") bar = { title: "PredicMotor", isBrand: true, showBack: false };
  else if (isVehList) bar = { title: "Mis vehículos", isBrand: false, showBack: false };
  else if (isVehDetail) bar = { title: getVehicle(state, state.openVehId).name, isBrand: false, showBack: true };
  else if (state.tab === "talleres") bar = { title: "Talleres", isBrand: false, showBack: false };
  else bar = { title: "Mi cuenta", isBrand: false, showBack: false };

  return (
    <div className="app-shell">
      <div className="app-frame">
        <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", position: "relative", display: "flex", flexDirection: "column" }}>
          <TopAppBar
            title={bar.title}
            showBack={bar.showBack}
            onBack={() => dispatch({ type: "BACK_TO_LIST" })}
            isBrand={bar.isBrand}
            isLight={state.theme === "light"}
            onToggleTheme={() => dispatch({ type: "TOGGLE_THEME" })}
            alertCount={overall.alertCount}
          />

          <div style={{ flex: 1, padding: "4px 16px 26px" }}>
            {state.tab === "home" && <Home />}
            {isVehList && <VehiculosList />}
            {isVehDetail && <VehicleDetail vehId={state.openVehId} />}
            {state.tab === "talleres" && <Talleres />}
            {state.tab === "cuenta" && <Cuenta />}
          </div>

          {isVehList && (
            <button
              onClick={() => dispatch({ type: "OPEN_ADD" })}
              style={{
                position: "absolute", right: 18, bottom: 96, zIndex: 8,
                display: "inline-flex", alignItems: "center", gap: 9, height: 56, padding: "0 20px",
                border: "none", borderRadius: 18, background: "var(--primary-container)", color: "var(--on-primary-container)",
                fontSize: 14, fontWeight: 600, cursor: "pointer", boxShadow: "0 8px 20px -4px rgba(0,0,0,.35)",
              }}
            >
              <Icon name="add" size={20} /> Agregar
            </button>
          )}
        </div>

        <BottomNav tab={state.tab} onChange={(t) => dispatch({ type: "SET_TAB", tab: t })} alertCount={overall.alertCount} />

        <ComponentSheet />
        <UpdateKmSheet />
        <AddVehicleSheet />
        <Toast message={state.toast} />
      </div>
    </div>
  );
}
