import { exercises } from './exercises';
import { skipIntros } from './locale.svelte';

/** Eine Station der Session: Index in exercises.ts und Dauer in Sekunden. */
export type SessionStep = { index: number; seconds: number };

const STORAGE_KEY = 'beckenboden-session-start';
const PLAN_KEY = 'beckenboden-session-plan';
/** Position im Ablauf (ab 0), nötig, weil eine Übung mehrmals vorkommen kann. */
const STEP_PARAM = 'schritt';

export const defaultStep = (index: number): SessionStep => ({ index, seconds: exercises[index].durationSeconds });

const isStep = (value: unknown): value is SessionStep => {
  const { index, seconds } = (value ?? {}) as Partial<SessionStep>;
  return Number.isInteger(index) && exercises[index!] !== undefined && Number.isFinite(seconds) && seconds! > 0;
};

/** Speichert den Ablauf und liefert die Adresse der ersten Übung. */
export function startSession(plan: SessionStep[]): string {
  sessionStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  getSessionStart(true);
  return getStepHref(0);
}

export function getSessionPlan(): SessionStep[] {
  const allExercises = exercises.map((_, index) => defaultStep(index));
  if (typeof sessionStorage === 'undefined') return allExercises;

  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(PLAN_KEY) ?? '[]');
    const plan = Array.isArray(stored) ? stored.filter(isStep) : [];
    return plan.length > 0 ? plan : allExercises;
  } catch {
    return allExercises;
  }
}

/** Position der Übung im Ablauf, -1 wenn sie nicht dazugehört. */
export function getStepPosition(exerciseIndex: number, url: URL): number {
  const plan = getSessionPlan();
  const position = Number(url.searchParams.get(STEP_PARAM) ?? NaN);
  return plan[position]?.index === exerciseIndex ? position : plan.findIndex((step) => step.index === exerciseIndex);
}

export function getStepHref(position: number): string {
  const step = getSessionPlan()[position];
  if (step === undefined) return '/abschluss';
  return `/uebung-${step.index + 1}${skipIntros.value ? '' : '-intro'}?${STEP_PARAM}=${position}`;
}

export function getTotalSessionSeconds(): number {
  return getSessionPlan().reduce((sum, step) => sum + step.seconds, 0);
}

export function getSessionStart(reset = false): number {
  if (typeof sessionStorage === 'undefined') return Date.now();

  if (reset) {
    const now = Date.now();
    sessionStorage.setItem(STORAGE_KEY, String(now));
    return now;
  }

  const stored = sessionStorage.getItem(STORAGE_KEY);
  if (stored) return Number(stored);

  const now = Date.now();
  sessionStorage.setItem(STORAGE_KEY, String(now));
  return now;
}