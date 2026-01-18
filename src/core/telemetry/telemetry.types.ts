export type Architecture = 'proxy' | 'pom';
export type Platform = 'web' | 'android' | 'ios';
export type Viewport = 'desktop' | 'responsive';
export type Driver = 'playwright' | 'appium';

export type StepResult = 'PASSED' | 'FAILED' | 'SKIPPED' | 'UNDEFINED' | string;

export interface TelemetryEvent {
  runId: string;
  timestamp: string;

  architecture: Architecture;
  platform: Platform;
  viewport?: Viewport;
  driver: Driver;

  feature?: string;
  scenario?: string;
  step?: string;

  eventType: string;         // e.g. RUN_START, STEP_END, etc.
  durationMs?: number;

  result?: StepResult;       // from cucumber step result
  errorMessage?: string;     // we added this in hooks.ts (optional but recommended)

  // keep optional blocks if you use them elsewhere
  action?: { name: string; target?: string };
  locator?: { key: string; resolvedFor: string };
  error?: { name: string; message: string; stack?: string };
}
