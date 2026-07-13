// Real-world brand/model/engine catalog + maintenance archetypes,
// ported from buildCatalog()/compsForArch() in the design prototype.

const atmo = (d) => ({ label: d + " Gasolina", short: d, arch: "atmo" });
const turbo = (d) => ({ label: d + " Turbo", short: d + "T", arch: "turbo" });
const hev = (d) => ({ label: d + " Híbrido", short: d + " HEV", arch: "hev" });
const epw = (d) => ({ label: d + " e-Power", short: "e-Power", arch: "epower" });
const dsl = (d) => ({ label: d + " Diésel Turbo", short: d + "D", arch: "diesel" });
const moto = (cc, desc) => ({ label: cc + " " + desc, short: cc, arch: "moto" });

export const CATALOG = [
  {
    id: "suv", label: "SUV / Camioneta",
    brands: [
      { name: "Toyota", models: [
        { name: "RAV4", engines: [atmo("2.0L"), hev("2.5L")] },
        { name: "Corolla Cross", engines: [atmo("1.8L"), hev("1.8L")] },
        { name: "Fortuner", engines: [atmo("2.7L"), dsl("2.8L")] },
      ]},
      { name: "Kia", models: [
        { name: "Sportage", engines: [atmo("2.0L"), turbo("1.6L"), hev("1.6L")] },
        { name: "Seltos", engines: [atmo("1.6L"), turbo("1.6L")] },
        { name: "Sorento", engines: [atmo("2.5L"), hev("1.6L"), dsl("2.2L")] },
      ]},
      { name: "Hyundai", models: [
        { name: "Tucson", engines: [atmo("2.0L"), turbo("1.6L"), hev("1.6L")] },
        { name: "Santa Fe", engines: [atmo("2.5L"), hev("1.6L")] },
        { name: "Creta", engines: [atmo("1.5L"), turbo("1.5L")] },
      ]},
      { name: "Ford", models: [
        { name: "Territory", engines: [turbo("1.5L")] },
        { name: "Escape", engines: [turbo("1.5L"), turbo("2.0L")] },
        { name: "Everest", engines: [dsl("2.0L"), dsl("3.0L")] },
      ]},
      { name: "Mazda", models: [
        { name: "CX-5", engines: [atmo("2.0L"), atmo("2.5L"), turbo("2.5L")] },
        { name: "CX-30", engines: [atmo("2.0L")] },
        { name: "CX-9", engines: [turbo("2.5L")] },
      ]},
      { name: "Nissan", models: [
        { name: "X-Trail", engines: [atmo("2.5L"), epw("1.5L")] },
        { name: "Kicks", engines: [atmo("1.6L")] },
        { name: "Qashqai", engines: [turbo("1.3L"), epw("1.5L")] },
      ]},
    ],
  },
  {
    id: "auto", label: "Auto",
    brands: [
      { name: "Toyota", models: [
        { name: "Corolla", engines: [atmo("1.8L"), atmo("2.0L"), hev("1.8L")] },
        { name: "Yaris", engines: [atmo("1.5L")] },
      ]},
      { name: "Kia", models: [
        { name: "Rio", engines: [atmo("1.4L"), atmo("1.6L")] },
        { name: "Cerato", engines: [atmo("2.0L"), turbo("1.6L")] },
      ]},
      { name: "Hyundai", models: [
        { name: "Accent", engines: [atmo("1.4L"), atmo("1.6L")] },
        { name: "Elantra", engines: [atmo("2.0L"), turbo("1.6L"), hev("1.6L")] },
      ]},
      { name: "Ford", models: [
        { name: "Mustang", engines: [turbo("2.3L")] },
        { name: "Focus", engines: [turbo("1.5L")] },
      ]},
      { name: "Mazda", models: [
        { name: "Mazda3", engines: [atmo("2.0L"), atmo("2.5L")] },
        { name: "Mazda2", engines: [atmo("1.5L")] },
      ]},
      { name: "Nissan", models: [
        { name: "Versa", engines: [atmo("1.6L")] },
        { name: "Sentra", engines: [atmo("2.0L")] },
      ]},
    ],
  },
  {
    id: "moto", label: "Moto",
    brands: [
      { name: "Voge", models: [
        { name: "525 DSX", engines: [moto("471cc", "Bicilíndrico")] },
        { name: "300 Rally", engines: [moto("292cc", "Monocilíndrico")] },
      ]},
      { name: "Honda", models: [
        { name: "CB500X", engines: [moto("471cc", "Bicilíndrico")] },
        { name: "XR190L", engines: [moto("184cc", "Monocilíndrico")] },
        { name: "Tornado XR250", engines: [moto("249cc", "Monocilíndrico")] },
      ]},
      { name: "Bajaj", models: [
        { name: "Dominar 400", engines: [moto("373cc", "Monocilíndrico")] },
        { name: "Pulsar NS200", engines: [moto("199cc", "Monocilíndrico")] },
      ]},
      { name: "Royal Enfield", models: [
        { name: "Himalayan", engines: [moto("411cc", "Monocilíndrico")] },
        { name: "Classic 350", engines: [moto("349cc", "Monocilíndrico")] },
      ]},
      { name: "Yamaha", models: [
        { name: "MT-03", engines: [moto("321cc", "Bicilíndrico")] },
        { name: "FZ25", engines: [moto("249cc", "Monocilíndrico")] },
      ]},
    ],
  },
];

export function archTypeShort(a) {
  return a === "diesel" ? "Diésel"
    : a === "hev" ? "Híbrido"
    : a === "epower" ? "Híbrido serie"
    : a === "moto" ? "Moto"
    : "Combustión";
}

export function archProfile(a) {
  return a === "turbo" ? "Motor turbo a gasolina: el aceite trabaja a mayor temperatura, por eso su cambio es más frecuente (5.000 km)."
    : a === "diesel" ? "Motor diésel turbo: usa aceite específico y un filtro de combustible propio, clave para proteger los inyectores."
    : a === "hev" ? "Híbrido paralelo: el frenado regenerativo alarga la vida de pastillas y discos, pero el motor sigue teniendo aceite y filtros."
    : a === "epower" ? "Híbrido en serie: el motor a gasolina solo genera electricidad. Tracción 100% eléctrica y frenado regenerativo → frenos de larga vida."
    : a === "moto" ? "Transmisión por cadena: mantenimiento manual y frecuente. La cadena necesita lubricación cada ~1.000 km."
    : "Motor atmosférico a gasolina: intervalos de servicio estándar y aceite de larga duración (10.000 km).";
}

export function compsForArch(a) {
  const oil = (iv, km, mo, note) => ({ key: "aceite", name: "Aceite + filtro", icon: "oil", interval: iv, intervalKm: km, intervalMonths: mo, note });
  const air = (iv, km) => ({ key: "aire", name: "Filtro de aire", icon: "filter", interval: iv, intervalKm: km });
  const cab = () => ({ key: "hab", name: "Filtro de habitáculo", icon: "filter", interval: "cada 15.000 km", intervalKm: 15000 });
  const tire = () => ({ key: "llantas", name: "Llantas", icon: "tire", interval: "40.000–50.000 km", intervalKm: 45000 });
  const bf = () => ({ key: "liq", name: "Líquido de frenos", icon: "drop", interval: "40.000 km · 2 años", intervalKm: 40000, intervalMonths: 24 });

  if (a === "moto") return [
    oil("5.000 km · 6 meses", 5000, 6, "Aceite JASO MA2 (embrague húmedo). El filtro se cambia junto con el aceite."),
    { key: "cad_lub", name: "Lubricación de cadena", icon: "chain", interval: "800–1.000 km", intervalKm: 1000, note: "Manual y muy frecuente — también tras lluvia o lavado. Es lo que más diferencia a la moto de un auto." },
    { key: "cad_ten", name: "Tensión de cadena", icon: "chain", interval: "cada 1.000 km", intervalKm: 1000 },
    { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "15.000–20.000 km", intervalKm: 20000 },
    { key: "llantas", name: "Llantas", icon: "tire", interval: "20.000–25.000 km", intervalKm: 24000 },
    { key: "liq", name: "Líquido de frenos", icon: "drop", interval: "cada 2 años", intervalMonths: 24 },
    { key: "refri", name: "Refrigerante", icon: "coolant", interval: "cada 2 años", intervalMonths: 24 },
  ];
  if (a === "diesel") return [
    oil("10.000 km · 12 meses", 10000, 12, "Diésel: usa aceite específico de alta exigencia."),
    air("cada 20.000 km", 20000),
    { key: "comb", name: "Filtro de combustible", icon: "filter", interval: "20.000–40.000 km", intervalKm: 30000, note: "Crítico en diésel: protege los inyectores de alta presión." },
    cab(),
    { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "cada 40.000 km", intervalKm: 40000 },
    tire(), bf(),
    { key: "refri", name: "Refrigerante", icon: "coolant", interval: "larga duración", intervalMonths: 96 },
  ];
  if (a === "hev") return [
    oil("10.000 km · 12 meses", 10000, 12),
    air("cada 20.000 km", 20000), cab(),
    { key: "frenos", name: "Pastillas y discos", icon: "brakes", interval: "~60.000–80.000 km", intervalKm: 70000, highlight: "Vida extendida — regenerativo", note: "El frenado regenerativo usa el motor eléctrico para frenar, así que los frenos se desgastan mucho menos." },
    tire(),
    { key: "bujias", name: "Bujías", icon: "spark", interval: "cada 100.000 km", intervalKm: 100000 },
    bf(),
    { key: "refri", name: "Refrigerante", icon: "coolant", interval: "larga duración", intervalMonths: 96 },
  ];
  if (a === "epower") return [
    { ...oil("12.000 km · 12 meses", 12000, 12, "El motor a gasolina solo genera electricidad; el intervalo lo calcula la computadora (\"km inteligente\")."), smart: true },
    air("20.000–30.000 km", 27000),
    cab(),
    { key: "frenos", name: "Pastillas y discos", icon: "brakes", interval: "~60.000–80.000 km", intervalKm: 70000, highlight: "Vida extendida — regenerativo", note: "Tracción 100% eléctrica: los frenos se desgastan mucho menos. Gran diferenciador del híbrido serie." },
    tire(), bf(),
    { key: "refri", name: "Refrigerante", icon: "coolant", interval: "larga duración", intervalMonths: 96 },
  ];
  if (a === "turbo") return [
    oil("5.000 km · 12 meses", 5000, 12, "Motor turbo: el aceite trabaja a mayor temperatura, por eso el intervalo es más corto."),
    air("cada 20.000 km", 20000), cab(),
    { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "30.000–40.000 km", intervalKm: 35000 },
    tire(),
    { key: "bujias", name: "Bujías", icon: "spark", interval: "40.000–60.000 km", intervalKm: 45000 },
    bf(),
    { key: "refri", name: "Refrigerante", icon: "coolant", interval: "60.000 km · 4 años", intervalKm: 60000, intervalMonths: 48 },
  ];
  return [
    oil("10.000 km · 12 meses", 10000, 12),
    air("cada 20.000 km", 20000), cab(),
    { key: "pastillas", name: "Pastillas de freno", icon: "brakes", interval: "30.000–40.000 km", intervalKm: 35000 },
    tire(),
    { key: "bujias", name: "Bujías", icon: "spark", interval: "cada 60.000 km", intervalKm: 60000 },
    bf(),
    { key: "refri", name: "Refrigerante", icon: "coolant", interval: "60.000 km · 4 años", intervalKm: 60000, intervalMonths: 48 },
  ];
}
