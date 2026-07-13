// Material Symbols name lookups, ported from icon()/vehGlyph() in the prototype.
const COMPONENT_ICON_MAP = {
  oil: "oil_barrel",
  drop: "water_drop",
  coolant: "mode_cool",
  chain: "link",
  brakes: "album",
  tire: "tire_repair",
  filter: "filter_alt",
  spark: "bolt",
};

export function componentIconName(type) {
  return COMPONENT_ICON_MAP[type] || "build";
}

export function vehicleIconName(vehicle) {
  const isMoto = vehicle.arch === "moto" || (vehicle.typeShort && vehicle.typeShort.includes("Moto"));
  return isMoto ? "two_wheeler" : "directions_car";
}
