import { vehicleComponents, vehicleHealth, estKm } from "./maintenance";
import { TODAY } from "./today";

export function getVehicle(state, id) {
  return state.vehicles.find((v) => v.id === id);
}

export function getEstKm(state, id) {
  return estKm(state.reported[id], TODAY);
}

export function getVehicleComponents(state, id) {
  const vehicle = getVehicle(state, id);
  return vehicleComponents(vehicle, state.last[id], state.reported[id], TODAY);
}

export function getVehicleHealth(state, id) {
  return vehicleHealth(getVehicleComponents(state, id));
}

export function getOverallHealth(state) {
  let tOk = 0, tWarn = 0, tBad = 0, sumPct = 0;
  state.vehicles.forEach((v) => {
    const h = getVehicleHealth(state, v.id);
    tOk += h.nOk; tWarn += h.nWarn; tBad += h.nBad; sumPct += h.pct;
  });
  const pct = state.vehicles.length ? Math.round(sumPct / state.vehicles.length) : 0;
  const worst = tBad > 0 ? "danger" : tWarn > 0 ? "warn" : "ok";
  return { pct, nOk: tOk, nWarn: tWarn, nBad: tBad, worst, alertCount: tWarn + tBad };
}

// Flattened, worst-first list of every non-OK component across every vehicle.
export function getAllAlerts(state) {
  const alerts = [];
  state.vehicles.forEach((v) => {
    getVehicleComponents(state, v.id).forEach((c) => {
      if (c.status === "ok") return;
      alerts.push({ vehId: v.id, vehName: v.name, comp: c });
    });
  });
  alerts.sort((a, b) => a.comp.sortR - b.comp.sortR);
  return alerts;
}
