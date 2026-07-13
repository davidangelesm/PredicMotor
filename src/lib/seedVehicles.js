// The 4 preloaded demo vehicles, ported from buildMeta() in the design prototype.
// Each `arch` matches an archetype in catalog.js so user-added vehicles use the
// same engine (compsForArch) as these seeded ones.

export const SEED_VEHICLES = [
  {
    id: "voge", name: "Voge 525DSX", type: "Moto de ruta", typeShort: "Moto", arch: "moto",
    reportedKm: 14000, reportedDate: "2026-05-25", kmPerMonth: 900,
    profile: "Transmisión por cadena: mantenimiento manual y muy frecuente. La cadena necesita lubricación cada ~1.000 km, por eso conviene ingresar el km seguido.",
    comps: [
      { key: "aceite", name: "Aceite + filtro", icon: "oil", interval: "5.000 km · 6 meses", intervalKm: 5000, intervalMonths: 6, lastKm: 11000, lastDate: "2025-12-10", note: "Aceite JASO MA2 (moto de embrague húmedo). El filtro se cambia junto con el aceite." },
      { key: "cad_lub", name: "Lubricación de cadena", icon: "chain", interval: "800–1.000 km", intervalKm: 1000, lastKm: 14490, lastDate: "2026-05-20", note: "Se hace manual y muy seguido — también tras lluvia o lavado. Es lo que más diferencia a la moto de un auto." },
      { key: "cad_ten", name: "Tensión de cadena", icon: "chain", interval: "cada 1.000 km", intervalKm: 1000, lastKm: 14400, lastDate: "2026-05-10", note: "Ajuste de la holgura de la cadena." },
      { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "15.000–20.000 km", intervalKm: 20000, lastKm: 0, lastDate: "2024-09-01" },
      { key: "llantas", name: "Llantas", icon: "tire", interval: "20.000–25.000 km", intervalKm: 24000, lastKm: 0, lastDate: "2024-09-01" },
      { key: "liq", name: "Líquido de frenos", icon: "drop", interval: "cada 2 años", intervalMonths: 24, lastKm: 0, lastDate: "2024-06-01", note: "Higroscópico: absorbe humedad con el tiempo, por eso el intervalo es por fecha, no por km." },
      { key: "refri", name: "Refrigerante", icon: "coolant", interval: "cada 2 años", intervalMonths: 24, lastKm: 0, lastDate: "2025-02-01" },
    ],
  },
  {
    id: "chery", name: "Chery Tiggo 7 Pro", type: "Combustión · Turbo", typeShort: "Combustión", arch: "turbo",
    reportedKm: 26800, reportedDate: "2026-06-10", kmPerMonth: 1500,
    profile: "Motor turbo a combustión: el aceite trabaja a mayor temperatura, por eso el intervalo de aceite es corto (5.000 km) pese a ser un auto moderno.",
    comps: [
      { key: "aceite", name: "Aceite + filtro", icon: "oil", interval: "5.000 km · 12 meses", intervalKm: 5000, intervalMonths: 12, lastKm: 24000, lastDate: "2025-09-01", note: "Aceite 10W-40. Programa de servicio Perú (turbo = intervalo corto)." },
      { key: "aire", name: "Filtro de aire", icon: "filter", interval: "cada 20.000 km", intervalKm: 20000, lastKm: 20000, lastDate: "2025-02-01" },
      { key: "hab", name: "Filtro de habitáculo", icon: "filter", interval: "cada 15.000 km", intervalKm: 15000, lastKm: 15000, lastDate: "2025-05-01" },
      { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "30.000–40.000 km", intervalKm: 35000, lastKm: 0, lastDate: "2024-01-01" },
      { key: "llantas", name: "Llantas", icon: "tire", interval: "40.000–50.000 km", intervalKm: 45000, lastKm: 0, lastDate: "2024-01-01" },
      { key: "bujias", name: "Bujías", icon: "spark", interval: "40.000–60.000 km", intervalKm: 50000, lastKm: 0, lastDate: "2024-01-01" },
      { key: "liq", name: "Líquido de frenos", icon: "drop", interval: "40.000 km · 2 años", intervalKm: 40000, intervalMonths: 24, lastKm: 0, lastDate: "2024-05-01" },
      { key: "refri", name: "Refrigerante", icon: "coolant", interval: "60.000 km · 4 años", intervalKm: 60000, intervalMonths: 48, lastKm: 0, lastDate: "2025-01-01" },
    ],
  },
  {
    id: "kia", name: "Kia Soul", type: "Combustión", typeShort: "Combustión", arch: "atmo",
    reportedKm: 60500, reportedDate: "2026-06-01", kmPerMonth: 1200,
    profile: "Motor atmosférico: el aceite dura más (cada 10.000 km) que en el turbo. Mismo tipo de combustión, pero perfil de aceite distinto.",
    comps: [
      { key: "aceite", name: "Aceite + filtro", icon: "oil", interval: "10.000 km · 12 meses", intervalKm: 10000, intervalMonths: 12, lastKm: 57000, lastDate: "2026-01-10" },
      { key: "aire", name: "Filtro de aire", icon: "filter", interval: "cada 20.000 km", intervalKm: 20000, lastKm: 40000, lastDate: "2024-11-01" },
      { key: "hab", name: "Filtro de habitáculo", icon: "filter", interval: "cada 15.000 km", intervalKm: 15000, lastKm: 60000, lastDate: "2026-04-01" },
      { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "30.000–40.000 km", intervalKm: 35000, lastKm: 30000, lastDate: "2024-06-01" },
      { key: "llantas", name: "Llantas", icon: "tire", interval: "40.000–50.000 km", intervalKm: 45000, lastKm: 20000, lastDate: "2024-01-01" },
      { key: "bujias", name: "Bujías", icon: "spark", interval: "cada 60.000 km", intervalKm: 60000, lastKm: 10000, lastDate: "2024-01-01" },
      { key: "liq", name: "Líquido de frenos", icon: "drop", interval: "40.000 km · 2 años", intervalKm: 40000, intervalMonths: 24, lastKm: 30000, lastDate: "2025-06-01" },
    ],
  },
  {
    id: "nissan", name: "Nissan X-Trail e-Power", type: "Híbrido en serie", typeShort: "Híbrido serie", arch: "epower",
    reportedKm: 32000, reportedDate: "2026-06-05", kmPerMonth: 1400,
    profile: "Híbrido serie: el motor a gasolina solo genera electricidad, nunca mueve las ruedas. Tracción 100% eléctrica con frenado regenerativo → los frenos duran ~2–3× más, pero el motor sigue teniendo aceite y filtros.",
    comps: [
      { key: "aceite", name: "Aceite + filtro", icon: "oil", interval: "12.000 km · 12 meses", intervalKm: 12000, intervalMonths: 12, lastKm: 23500, lastDate: "2025-11-01", smart: true, note: "Intervalo calculado por la computadora del auto (\"km inteligente\") según cómo se usó el motor generador." },
      { key: "aire", name: "Filtro de aire", icon: "filter", interval: "20.000–30.000 km", intervalKm: 27000, lastKm: 9000, lastDate: "2025-01-01" },
      { key: "hab", name: "Filtro de habitáculo", icon: "filter", interval: "cada 15.000 km", intervalKm: 15000, lastKm: 30000, lastDate: "2026-03-01" },
      { key: "frenos", name: "Pastillas y discos", icon: "brakes", interval: "~60.000–80.000 km", intervalKm: 70000, lastKm: 0, lastDate: "2024-01-01", highlight: "Vida extendida — regenerativo", note: "El frenado regenerativo usa el motor eléctrico para frenar, así que las pastillas y discos se desgastan mucho menos. Es el gran diferenciador del híbrido serie." },
      { key: "llantas", name: "Llantas", icon: "tire", interval: "40.000–50.000 km", intervalKm: 45000, lastKm: 0, lastDate: "2024-01-01" },
      { key: "liq", name: "Líquido de frenos", icon: "drop", interval: "40.000 km · 2 años", intervalKm: 40000, intervalMonths: 24, lastKm: 0, lastDate: "2025-03-01" },
      { key: "refri", name: "Refrigerante", icon: "coolant", interval: "larga duración", intervalMonths: 96, lastKm: 0, lastDate: "2024-06-01" },
    ],
  },
];
