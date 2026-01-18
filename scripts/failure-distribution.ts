import { events } from './collect-metrics';

function normalize(msg: string): string {
  return msg
    .split('\n')[0] // first line is usually enough for grouping
    .trim()
    .replace(/\s+/g, ' ');
}

const failedSteps = events.filter(
  (e) => e.eventType === 'STEP_END' && String(e.result).toUpperCase() === 'FAILED'
);

const grouped = failedSteps.reduce<Record<string, number>>((acc, e) => {
  const label = normalize(String(e.errorMessage ?? 'UNKNOWN_ERROR'));
  const key = [
    e.architecture ?? 'unknown',
    e.platform ?? 'unknown',
    e.viewport ?? 'na',
    label
  ].join('|');

  acc[key] = (acc[key] ?? 0) + 1;
  return acc;
}, {});

const top = Object.entries(grouped)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 50)
  .map(([key, count]) => ({ key, count }));

console.log({
  totalFailedSteps: failedSteps.length,
  topFailureBuckets: top
});