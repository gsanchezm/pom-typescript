import { events } from './collect-metrics';

type Key = string;

function quantile(values: number[], q: number): number {
  if (!values.length) return NaN;
  const sorted = [...values].sort((a, b) => a - b);
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  return sorted[base + 1] !== undefined
    ? sorted[base] + rest * (sorted[base + 1] - sorted[base])
    : sorted[base];
}

function summarize(values: number[]) {
  const n = values.length;
  if (!n) return null;
  const sum = values.reduce((a, b) => a + b, 0);
  return {
    n,
    mean: sum / n,
    median: quantile(values, 0.5),
    p90: quantile(values, 0.9),
    p95: quantile(values, 0.95)
  };
}

// Step-level durations (from STEP_END)
const stepEvents = events.filter(
  (e) => e.eventType === 'STEP_END' && typeof e.durationMs === 'number'
);

const groups = new Map<Key, number[]>();

for (const e of stepEvents) {
  const key = [
    e.architecture ?? 'unknown',
    e.platform ?? 'unknown',
    e.viewport ?? 'na',
    e.driver ?? 'unknown'
  ].join('|');

  const arr = groups.get(key) ?? [];
  arr.push(e.durationMs!);
  groups.set(key, arr);
}

const out = [...groups.entries()].map(([key, values]) => ({
  key,
  ...summarize(values)
}));

console.log({
  stepDurationSummaryByArchPlatform: out.sort((a, b) => (b.n ?? 0) - (a.n ?? 0))
});