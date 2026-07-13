import { SEED_VEHICLES } from "../lib/seedVehicles";
import { CATALOG, compsForArch, archProfile, archTypeShort } from "../lib/catalog";
import { estKm, parseNum, isoDate } from "../lib/maintenance";
import { TODAY } from "../lib/today";

export function createInitialState() {
  const vehicles = SEED_VEHICLES.map((v) => ({ ...v, comps: v.comps.map((c) => ({ ...c })) }));
  const reported = {}, last = {};
  vehicles.forEach((v) => {
    reported[v.id] = { km: v.reportedKm, date: v.reportedDate, per: v.kmPerMonth };
    last[v.id] = {};
    v.comps.forEach((c) => { last[v.id][c.key] = { km: c.lastKm, date: c.lastDate }; });
  });

  const prefersDark =
    typeof window !== "undefined" && window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  return {
    loggedIn: false,
    theme: prefersDark ? "dark" : "light",
    tab: "home",
    openVehId: null,
    vehicles, reported, last,
    order: vehicles.map((v) => v.id),
    detailId: null, detailKey: null,
    showKm: false, kmVehId: null, kmDraft: "", perDraft: "",
    showAdd: false,
    addTipo: null, addBrand: null, addModel: null, addEngine: null, addYear: null,
    addOpenMenu: null, addKm: "", addPer: "",
    toast: "", toastId: 0,
    notif: true,
    email: "diego.mendoza@gmail.com", password: "", showPass: false,
    account: { name: "Diego Mendoza", email: "diego.mendoza@gmail.com", initials: "DM" },
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.state };

    case "LOGIN":
      return { ...state, loggedIn: true, tab: "home" };
    case "LOGOUT":
      return { ...state, loggedIn: false, tab: "home", openVehId: null, password: "" };

    case "SET_TAB":
      return { ...state, tab: action.tab, openVehId: null, detailId: null, detailKey: null, showKm: false, showAdd: false };
    case "OPEN_VEHICLE":
      return { ...state, tab: "vehiculos", openVehId: action.id };
    case "BACK_TO_LIST":
      return { ...state, openVehId: null };

    case "OPEN_DETAIL":
      return { ...state, detailId: action.id, detailKey: action.key };
    case "CLOSE_DETAIL":
      return { ...state, detailId: null, detailKey: null };

    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    case "TOGGLE_NOTIF":
      return { ...state, notif: !state.notif };

    case "OPEN_KM": {
      const r = state.reported[action.id];
      return { ...state, showKm: true, kmVehId: action.id, kmDraft: String(estKm(r, TODAY)), perDraft: String(r.per) };
    }
    case "CLOSE_KM":
      return { ...state, showKm: false };
    case "SET_KM_DRAFT":
      return { ...state, kmDraft: action.value };
    case "SET_PER_DRAFT":
      return { ...state, perDraft: action.value };
    case "SAVE_KM": {
      const id = state.kmVehId;
      const km = parseNum(state.kmDraft), per = parseNum(state.perDraft);
      const reported = { ...state.reported, [id]: { km, per, date: isoDate(TODAY) } };
      return { ...state, reported, showKm: false, toast: "Kilometraje actualizado · alertas recalculadas", toastId: state.toastId + 1 };
    }

    case "REGISTER_CHANGE": {
      const { id, key } = action;
      const est = estKm(state.reported[id], TODAY);
      const last = { ...state.last, [id]: { ...state.last[id], [key]: { km: est, date: isoDate(TODAY) } } };
      return { ...state, last, detailId: null, detailKey: null, toast: "Cambio registrado", toastId: state.toastId + 1 };
    }

    case "OPEN_ADD":
      return { ...state, showAdd: true, addTipo: null, addBrand: null, addModel: null, addEngine: null, addYear: null, addOpenMenu: null, addKm: "", addPer: "" };
    case "CLOSE_ADD":
      return { ...state, showAdd: false, addOpenMenu: null };
    case "TOGGLE_ADD_MENU":
      return { ...state, addOpenMenu: state.addOpenMenu === action.id ? null : action.id };
    case "SELECT_TIPO":
      return { ...state, addTipo: action.id, addBrand: null, addModel: null, addEngine: null, addOpenMenu: null };
    case "SELECT_BRAND":
      return { ...state, addBrand: action.name, addModel: null, addEngine: null, addOpenMenu: null };
    case "SELECT_MODEL":
      return { ...state, addModel: action.name, addEngine: null, addOpenMenu: null };
    case "SELECT_ENGINE":
      return { ...state, addEngine: action.index, addOpenMenu: null, addPer: state.addPer || (state.addTipo === "moto" ? "900" : "1200") };
    case "SELECT_YEAR":
      return { ...state, addYear: action.year, addOpenMenu: null };
    case "SET_ADD_KM":
      return { ...state, addKm: action.value };
    case "SET_ADD_PER":
      return { ...state, addPer: action.value };

    case "SAVE_ADD": {
      const S = state;
      const tipo = CATALOG.find((t) => t.id === S.addTipo);
      if (!tipo) return state;
      const brand = tipo.brands.find((b) => b.name === S.addBrand);
      if (!brand) return state;
      const model = brand.models.find((m) => m.name === S.addModel);
      if (!model) return state;
      const engine = S.addEngine != null ? model.engines[S.addEngine] : null;
      if (!engine || !S.addYear) return state;

      const km = parseNum(S.addKm);
      const per = parseNum(S.addPer) || (tipo.id === "moto" ? 900 : 1200);
      const iso = isoDate(TODAY);
      const comps = compsForArch(engine.arch).map((c) => ({ ...c, lastKm: km, lastDate: iso }));
      const id = "usr_" + Date.now();
      const name = brand.name + " " + model.name + (engine.arch === "moto" ? "" : " " + engine.short);
      const veh = {
        id, name, type: engine.label, typeShort: S.addYear + " · " + archTypeShort(engine.arch),
        arch: engine.arch, reportedKm: km, reportedDate: iso, kmPerMonth: per,
        profile: archProfile(engine.arch), comps,
      };
      const vehicles = [...S.vehicles, veh];
      const reported = { ...S.reported, [id]: { km, per, date: iso } };
      const last = { ...S.last, [id]: {} };
      comps.forEach((c) => { last[id][c.key] = { km, date: iso }; });
      const order = [...S.order, id];
      return {
        ...S, vehicles, reported, last, order,
        showAdd: false, addOpenMenu: null, tab: "vehiculos", openVehId: id,
        toast: name + " agregado a tu garaje", toastId: S.toastId + 1,
      };
    }

    case "CLEAR_TOAST":
      return { ...state, toast: "" };

    case "SET_EMAIL":
      return { ...state, email: action.value };
    case "SET_PASSWORD":
      return { ...state, password: action.value };
    case "TOGGLE_SHOW_PASS":
      return { ...state, showPass: !state.showPass };

    default:
      return state;
  }
}
