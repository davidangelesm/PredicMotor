import { createContext, useContext, useEffect, useReducer, useRef } from "react";
import { createInitialState, reducer } from "./store";

const STORAGE_KEY = "predicmotor-state-v1";
const PERSIST_KEYS = ["loggedIn", "theme", "notif", "vehicles", "reported", "last", "order", "email", "account"];

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function init() {
  const base = createInitialState();
  const persisted = loadPersisted();
  return persisted ? { ...base, ...persisted } : base;
}

const AppStateContext = createContext(null);
const AppDispatchContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);
  const toastTimer = useRef(null);

  useEffect(() => {
    const toPersist = {};
    PERSIST_KEYS.forEach((k) => { toPersist[k] = state[k]; });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
    } catch {
      // storage unavailable (private mode, quota) — demo state just won't survive reload
    }
  }, [state.loggedIn, state.theme, state.notif, state.vehicles, state.reported, state.last, state.order, state.email, state.account]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  useEffect(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    if (state.toast) {
      toastTimer.current = setTimeout(() => dispatch({ type: "CLEAR_TOAST" }), 2800);
    }
    return () => { if (toastTimer.current) clearTimeout(toastTimer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.toastId]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppProvider");
  return ctx;
}

export function useAppDispatch() {
  const ctx = useContext(AppDispatchContext);
  if (!ctx) throw new Error("useAppDispatch must be used within AppProvider");
  return ctx;
}
