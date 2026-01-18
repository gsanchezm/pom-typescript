import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export type TelemetryEvent = {
  eventType?: string;
  timestamp?: string;
  runId?: string;

  architecture?: string;
  platform?: string;
  viewport?: string;
  driver?: string;

  feature?: string;
  scenario?: string;
  step?: string;

  result?: string;
  durationMs?: number;

  errorMessage?: string;
};

const LOG_DIR = process.env.LOG_DIR ?? 'logs';

function listLogFiles(): string[] {
  // Optional: allow passing explicit files: `pnpm metrics:collect -- logs/a.jsonl logs/b.jsonl`
  const cliFiles = process.argv.slice(2).filter((x) => x.endsWith('.jsonl'));
  if (cliFiles.length) return cliFiles;

  if (!fs.existsSync(LOG_DIR)) return [];
  return fs
    .readdirSync(LOG_DIR)
    .filter((f) => f.endsWith('.jsonl'))
    .map((f) => path.join(LOG_DIR, f));
}

function parseJsonl(filePath: string): TelemetryEvent[] {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const lines = raw.split(/\r?\n/).filter(Boolean);

  const out: TelemetryEvent[] = [];
  for (const line of lines) {
    try {
      out.push(JSON.parse(line));
    } catch {
      // Ignore malformed lines (should be rare)
    }
  }
  return out;
}

export function loadEvents(): TelemetryEvent[] {
  const files = listLogFiles();
  const all = files.flatMap(parseJsonl);

  // Ensure deterministic order for analysis
  all.sort((a, b) => String(a.timestamp).localeCompare(String(b.timestamp)));
  return all;
}

export const events = loadEvents();

// Only print summary when running this file directly
function isMain(): boolean {
  return pathToFileURL(process.argv[1]).href === import.meta.url;
}

if (isMain()) {
  const byDriver = events.reduce<Record<string, number>>((acc, e) => {
    const k = e.driver ?? 'unknown';
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});

  const byPlatform = events.reduce<Record<string, number>>((acc, e) => {
    const k = e.platform ?? 'unknown';
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});

  const byArchitecture = events.reduce<Record<string, number>>((acc, e) => {
    const k = e.architecture ?? 'unknown';
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});

  console.log({
    files: listLogFiles(),
    totalEvents: events.length,
    byArchitecture,
    byDriver,
    byPlatform
  });
}