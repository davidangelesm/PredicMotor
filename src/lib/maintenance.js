// Predictive-maintenance engine, ported from the Claude Design prototype's
// compute()/health()/vehComps() logic (MotoCheck.dc.html).

const DAY_MS = 1000 * 60 * 60 * 24;
const MONTH_DAYS = 30.44;

// Parse a "YYYY-MM-DD" string as a local-midnight Date (avoids the UTC
// shift that `new Date(iso)` / `date.toISOString()` round-trips introduce
// near midnight in negative-UTC-offset timezones).
function parseISO(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function asDate(dateOrIso) {
  return typeof dateOrIso === "string" ? parseISO(dateOrIso) : dateOrIso;
}

export function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function fmt(n) {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function parseNum(s) {
  const n = parseInt(String(s).replace(/[^\d]/g, ""), 10);
  return isNaN(n) ? 0 : n;
}

export function addMonths(dateOrIso, m) {
  const d = asDate(dateOrIso);
  return new Date(d.getFullYear(), d.getMonth() + m, d.getDate());
}

export function monthsSince(dateOrIso, today) {
  const d = asDate(dateOrIso);
  return (today - d) / (DAY_MS * MONTH_DAYS);
}

export function monthYear(dateOrIso) {
  const d = asDate(dateOrIso);
  const mo = [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic",
  ];
  return mo[d.getMonth()] + " " + d.getFullYear();
}

export function estKm(reported, today) {
  return Math.round(reported.km + reported.per * monthsSince(reported.date, today));
}

export function statusLabel(status) {
  return status === "ok" ? "Al día" : status === "warn" ? "Próximo" : "Vencido";
}

function computeComponent(comp, last, est, today) {
  const cands = [];
  if (comp.intervalKm) {
    const nextKm = last.km + comp.intervalKm;
    cands.push({ type: "km", r: (nextKm - est) / comp.intervalKm, remainKm: nextKm - est, nextKm });
  }
  if (comp.intervalMonths) {
    const nextDate = addMonths(last.date, comp.intervalMonths);
    const remainDays = (nextDate - today) / DAY_MS;
    cands.push({ type: "time", r: remainDays / (comp.intervalMonths * MONTH_DAYS), remainDays, nextDate });
  }
  cands.sort((a, b) => a.r - b.r);
  const p = cands[0];
  const status = p.r <= 0 ? "danger" : p.r <= 0.2 ? "warn" : "ok";
  const pct = Math.round(Math.max(0, Math.min(1, 1 - p.r)) * 100) + "%";

  let remainMain = "", remainSub = "", remainFull = "";
  if (p.type === "km") {
    if (p.remainKm > 0) {
      remainMain = fmt(p.remainKm);
      remainSub = "km restantes";
      remainFull = fmt(p.remainKm) + " km restantes";
    } else {
      remainMain = "Vencido";
      remainSub = fmt(-p.remainKm) + " km atrás";
      remainFull = "Vencido hace " + fmt(-p.remainKm) + " km";
    }
  } else {
    const d = p.remainDays;
    if (d > 0) {
      const w = Math.round(d / 7);
      const mo = Math.round(d / MONTH_DAYS);
      const txt = d > 75 ? mo + (mo === 1 ? " mes" : " meses") : w + " sem";
      remainMain = txt;
      remainSub = "para el próximo";
      remainFull = txt + " para el próximo";
    } else {
      const mo = Math.max(1, Math.round(-d / MONTH_DAYS));
      const mtxt = mo === 1 ? "1 mes" : mo + " meses";
      remainMain = "Vencido";
      remainSub = mtxt + " atrás";
      remainFull = "Vencido hace " + mtxt;
    }
  }
  const nextLabel = p.type === "km" ? "≈ " + fmt(p.nextKm) + " km" : monthYear(p.nextDate);
  const lastLabel = last.km > 0 ? fmt(last.km) + " km · " + monthYear(last.date) : "Registro inicial";

  return { status, pct, remainMain, remainSub, remainFull, nextLabel, lastLabel, sortR: p.r };
}

// vehicle: { comps: [...] }; lastMap: { [compKey]: {km, date} }; reported: {km, per, date}
export function vehicleComponents(vehicle, lastMap, reported, today) {
  const est = estKm(reported, today);
  return vehicle.comps.map((c) => {
    const last = lastMap[c.key];
    const r = computeComponent(c, last, est, today);
    let tag = "", tagStatus = "";
    if (c.highlight) { tag = c.highlight; tagStatus = "ok"; }
    else if (c.smart) { tag = "km inteligente"; tagStatus = "primary"; }
    return { ...c, ...r, statusText: statusLabel(r.status), tag, tagStatus };
  });
}

export function vehicleHealth(comps) {
  let score = 0, nOk = 0, nWarn = 0, nBad = 0;
  comps.forEach((c) => {
    score += c.status === "ok" ? 100 : c.status === "warn" ? 60 : 20;
    if (c.status === "ok") nOk++;
    else if (c.status === "warn") nWarn++;
    else nBad++;
  });
  return {
    pct: Math.round(score / comps.length),
    nOk, nWarn, nBad,
    worst: nBad > 0 ? "danger" : nWarn > 0 ? "warn" : "ok",
  };
}
