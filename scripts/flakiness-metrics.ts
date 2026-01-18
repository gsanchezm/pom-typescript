import { events } from './collect-metrics';

type ScenarioKey = string;

function scenarioKey(e: any): ScenarioKey {
  return [
    e.architecture ?? 'unknown',
    e.platform ?? 'unknown',
    e.viewport ?? 'na',
    e.driver ?? 'unknown',
    e.feature ?? 'unknown-feature',
    e.scenario ?? 'unknown-scenario'
  ].join('|');
}

// Scenario outcome per (scenarioKey, runId)
const stepEnds = events.filter((e) => e.eventType === 'STEP_END' && e.runId);

const outcomeByScenarioRun = new Map<string, 'PASS' | 'FAIL'>();

for (const e of stepEnds) {
  const key = `${scenarioKey(e)}|${e.runId}`;
  const isFail = String(e.result).toUpperCase() === 'FAILED';

  const prev = outcomeByScenarioRun.get(key);
  if (prev === 'FAIL') continue;           // once failing, keep failing
  outcomeByScenarioRun.set(key, isFail ? 'FAIL' : 'PASS');
}

// Aggregate to scenario-level flakiness across runIds
const agg = new Map<ScenarioKey, { pass: number; fail: number; total: number }>();

for (const [k, outcome] of outcomeByScenarioRun.entries()) {
  const [scenarioK] = k.split('|'); // first part
  const cur = agg.get(scenarioK) ?? { pass: 0, fail: 0, total: 0 };

  cur.total += 1;
  if (outcome === 'FAIL') cur.fail += 1;
  else cur.pass += 1;

  agg.set(scenarioK, cur);
}

const results = [...agg.entries()].map(([k, v]) => ({
  scenarioKey: k,
  ...v,
  failureRate: v.total ? v.fail / v.total : 0,
  flaky: v.pass > 0 && v.fail > 0
}));

console.log({
  flakyScenarios: results.filter((r) => r.flaky).sort((a, b) => b.failureRate - a.failureRate).slice(0, 50),
  alwaysFailing: results.filter((r) => r.pass === 0 && r.fail > 0).sort((a, b) => b.fail - a.fail).slice(0, 50),
  summary: {
    totalScenarios: results.length,
    flakyCount: results.filter((r) => r.flaky).length
  }
});