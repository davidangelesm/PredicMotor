import Icon from "../components/Icon";
import Sheet from "../components/Sheet";
import { useAppState, useAppDispatch } from "../state/AppContext";
import { CATALOG, compsForArch } from "../lib/catalog";

const YEARS = [];
for (let y = 2026; y >= 2010; y--) YEARS.push(y);

function DropdownField({ label, value, placeholder, disabled, open, onToggle, options }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: "var(--on-surface-var)", margin: "0 0 6px 4px" }}>{label}</div>
      <button
        onClick={disabled ? undefined : onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 8, width: "100%", height: 54, padding: "0 16px",
          border: `1px solid ${open ? "var(--primary)" : "var(--outline)"}`, borderRadius: 12,
          background: disabled ? "var(--sc)" : "transparent", color: "var(--on-surface-var)",
          cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, fontFamily: "inherit",
        }}
      >
        <span style={{ flex: 1, textAlign: "left", fontSize: 15, color: value ? "var(--on-surface)" : "var(--on-surface-var)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {value || placeholder}
        </span>
        <Icon name={open ? "expand_less" : "expand_more"} size={22} />
      </button>
      {open && (
        <div style={{ marginTop: 6, background: "var(--sc-low)", border: "1px solid var(--outline-var)", borderRadius: 14, overflow: "hidden", maxHeight: 212, overflowY: "auto" }}>
          {options.map((o) => (
            <button
              key={o.label}
              onClick={o.select}
              style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "13px 15px", border: "none", background: o.selected ? "var(--sc-tertiary)" : "transparent", color: "var(--on-surface)", fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}
            >
              <span style={{ flex: 1, textAlign: "left" }}>{o.label}</span>
              {o.selected && (
                <span style={{ color: "var(--primary-ink)", display: "flex" }}>
                  <Icon name="check" size={18} />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AddVehicleSheet() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  if (!state.showAdd) return null;
  const close = () => dispatch({ type: "CLOSE_ADD" });

  const tipo = CATALOG.find((t) => t.id === state.addTipo);
  const brands = tipo ? tipo.brands : [];
  const brand = brands.find((b) => b.name === state.addBrand);
  const models = brand ? brand.models : [];
  const model = models.find((m) => m.name === state.addModel);
  const engines = model ? model.engines : [];
  const engine = state.addEngine != null && engines[state.addEngine] ? engines[state.addEngine] : null;

  const toggle = (id) => dispatch({ type: "TOGGLE_ADD_MENU", id });

  const fields = [
    {
      id: "tipo", label: "Tipo de vehículo", value: tipo?.label, placeholder: "Selecciona…", disabled: false,
      options: CATALOG.map((t) => ({ label: t.label, selected: state.addTipo === t.id, select: () => dispatch({ type: "SELECT_TIPO", id: t.id }) })),
    },
    {
      id: "brand", label: "Marca", value: brand?.name, placeholder: tipo ? "Selecciona…" : "Elige un tipo primero", disabled: !tipo,
      options: brands.map((b) => ({ label: b.name, selected: state.addBrand === b.name, select: () => dispatch({ type: "SELECT_BRAND", name: b.name }) })),
    },
    {
      id: "model", label: "Modelo", value: model?.name, placeholder: brand ? "Selecciona…" : "Elige una marca primero", disabled: !brand,
      options: models.map((m) => ({ label: m.name, selected: state.addModel === m.name, select: () => dispatch({ type: "SELECT_MODEL", name: m.name }) })),
    },
    {
      id: "engine", label: "Motor", value: engine?.label, placeholder: model ? "Selecciona…" : "Elige un modelo primero", disabled: !model,
      options: engines.map((e, i) => ({ label: e.label, selected: state.addEngine === i, select: () => dispatch({ type: "SELECT_ENGINE", index: i }) })),
    },
    {
      id: "year", label: "Año", value: state.addYear ? String(state.addYear) : "", placeholder: model ? "Selecciona…" : "Elige un modelo primero", disabled: !model,
      options: YEARS.map((y) => ({ label: String(y), selected: state.addYear === y, select: () => dispatch({ type: "SELECT_YEAR", year: y }) })),
    },
  ];

  const addReady = !!engine;
  let addPreview = "";
  if (engine) {
    const csx = compsForArch(engine.arch);
    const oilc = csx.find((c) => c.key === "aceite");
    const parts = ["Aceite cada " + oilc.interval];
    if (csx.some((c) => c.highlight)) parts.push("frenos de larga vida");
    if (csx.some((c) => c.smart)) parts.push("km inteligente");
    if (engine.arch === "moto") parts.push("cadena cada 1.000 km");
    addPreview = parts.join(" · ");
  }

  const canSave = !!(state.addTipo && state.addBrand && state.addModel && state.addEngine != null && state.addYear);

  return (
    <Sheet onClose={close} zIndex={50} maxHeight="86%">
      <div style={{ fontSize: 19, fontWeight: 600, color: "var(--on-surface)", marginBottom: 3 }}>Agregar vehículo</div>
      <div style={{ fontSize: 12.5, color: "var(--on-surface-var)", marginBottom: 18 }}>
        Elige tipo, marca, modelo y motor — cada configuración ajusta tu plan de mantenimiento.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
        {fields.map((f) => (
          <DropdownField key={f.id} {...f} open={state.addOpenMenu === f.id} onToggle={() => toggle(f.id)} />
        ))}
      </div>

      {addReady && (
        <div>
          <div style={{ display: "flex", gap: 10, padding: "12px 14px", borderRadius: 14, background: "var(--sc-tertiary)", marginBottom: 18 }}>
            <span style={{ color: "var(--primary-ink)", flex: "none", display: "flex" }}>
              <Icon name="settings_suggest" size={22} />
            </span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", color: "var(--primary-ink)", marginBottom: 3 }}>PLAN DE MANTENIMIENTO</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.5, color: "var(--on-surface2)" }}>{addPreview}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--on-surface-var)", marginBottom: 8 }}>Km actual</label>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--sc-high)", borderRadius: 13, padding: "0 14px" }}>
                <input
                  value={state.addKm}
                  onChange={(e) => dispatch({ type: "SET_ADD_KM", value: e.target.value })}
                  inputMode="numeric"
                  placeholder="0"
                  style={{ flex: 1, background: "transparent", border: "none", color: "var(--on-surface)", fontFamily: "'Roboto Mono'", fontSize: 16, fontWeight: 600, padding: "13px 0" }}
                />
                <span style={{ color: "var(--on-surface-var)", fontSize: 12 }}>km</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--on-surface-var)", marginBottom: 8 }}>Promedio</label>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--sc-high)", borderRadius: 13, padding: "0 14px" }}>
                <input
                  value={state.addPer}
                  onChange={(e) => dispatch({ type: "SET_ADD_PER", value: e.target.value })}
                  inputMode="numeric"
                  placeholder="0"
                  style={{ flex: 1, background: "transparent", border: "none", color: "var(--on-surface)", fontFamily: "'Roboto Mono'", fontSize: 16, fontWeight: 600, padding: "13px 0" }}
                />
                <span style={{ color: "var(--on-surface-var)", fontSize: 12 }}>km/mes</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={close} style={{ flex: 1, height: 50, border: "1px solid var(--outline)", borderRadius: 25, background: "transparent", color: "var(--on-surface)", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          Cancelar
        </button>
        <button
          onClick={() => canSave && dispatch({ type: "SAVE_ADD" })}
          disabled={!canSave}
          style={{
            flex: 1.5, height: 50, border: "none", borderRadius: 25,
            background: canSave ? "var(--primary)" : "var(--sc-high)",
            color: canSave ? "var(--on-primary)" : "var(--on-surface-var)",
            fontSize: 14, fontWeight: 600, cursor: canSave ? "pointer" : "not-allowed",
          }}
        >
          Agregar al garaje
        </button>
      </div>
    </Sheet>
  );
}
