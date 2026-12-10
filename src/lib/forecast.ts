// Forecasting from entered utilisation (plan item 7). Pure functions, shared by
// the aircraft planning tab and the dashboard.

export type Reading = { component: string; recordedOn: string; hours: number; cycles: number | null };
export type DueItem = {
  component: string;
  dueDate: string | null;
  dueHours: number | null;
  dueCycles: number | null;
};

const DAY = 86400000;

export function latestReading(readings: Reading[], component: string) {
  let best: Reading | null = null;
  for (const r of readings) {
    if (r.component !== component) continue;
    if (!best || new Date(r.recordedOn) > new Date(best.recordedOn)) best = r;
  }
  return best;
}

// Average daily hours and cycles over (up to) the last 180 days of readings.
export function usageRate(readings: Reading[], component: string) {
  const own = readings
    .filter((r) => r.component === component)
    .sort((a, b) => +new Date(a.recordedOn) - +new Date(b.recordedOn));
  if (own.length < 2) return null;
  const last = own[own.length - 1];
  const windowStart = +new Date(last.recordedOn) - 180 * DAY;
  const first = own.find((r) => +new Date(r.recordedOn) >= windowStart) ?? own[0];
  const days = (+new Date(last.recordedOn) - +new Date(first.recordedOn)) / DAY;
  if (days < 1 || first === last) return null;
  const hoursPerDay = (last.hours - first.hours) / days;
  const cyclesPerDay =
    last.cycles != null && first.cycles != null ? (last.cycles - first.cycles) / days : null;
  return { hoursPerDay: Math.max(0, hoursPerDay), cyclesPerDay, days: Math.round(days) };
}

export type Forecast = {
  date: Date | null; // earliest of calendar / hours / cycles limits
  basis: "date" | "hours" | "cycles" | null;
  hoursLeft: number | null;
  cyclesLeft: number | null;
};

export function forecastDue(item: DueItem, readings: Reading[]): Forecast {
  const candidates: { date: Date; basis: Forecast["basis"] }[] = [];
  if (item.dueDate) candidates.push({ date: new Date(item.dueDate), basis: "date" });
  const latest = latestReading(readings, item.component);
  const rate = usageRate(readings, item.component);
  let hoursLeft: number | null = null;
  let cyclesLeft: number | null = null;
  if (item.dueHours != null && latest) {
    hoursLeft = item.dueHours - latest.hours;
    if (rate && rate.hoursPerDay > 0)
      candidates.push({
        date: new Date(+new Date(latest.recordedOn) + (hoursLeft / rate.hoursPerDay) * DAY),
        basis: "hours",
      });
  }
  if (item.dueCycles != null && latest?.cycles != null) {
    cyclesLeft = item.dueCycles - latest.cycles;
    if (rate?.cyclesPerDay && rate.cyclesPerDay > 0)
      candidates.push({
        date: new Date(+new Date(latest.recordedOn) + (cyclesLeft / rate.cyclesPerDay) * DAY),
        basis: "cycles",
      });
  }
  candidates.sort((a, b) => +a.date - +b.date);
  return {
    date: candidates[0]?.date ?? null,
    basis: candidates[0]?.basis ?? null,
    hoursLeft,
    cyclesLeft,
  };
}

export function dueTone(date: Date | null, overdueByHoursOrCycles = false) {
  if (overdueByHoursOrCycles) return "red" as const;
  if (!date) return "neutral" as const;
  const days = (+date - Date.now()) / DAY;
  if (days < 0) return "red" as const;
  if (days <= 30) return "gold" as const;
  return "green" as const;
}

export const fmtDate = (d: Date | string | null) =>
  d
    ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "—";
