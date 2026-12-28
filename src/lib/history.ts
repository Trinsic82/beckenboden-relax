import { onMount } from 'svelte';

/** Übungszeit in Millisekunden je Kalendertag (Ortszeit, "JJJJ-MM-TT"). Liegt nur auf dem Gerät. */
export type History = Record<string, number>;

const STORAGE_KEY = 'beckenboden-history';
/** Kürzere Tage gelten als versehentlich gestartet und erscheinen nicht im Verlauf. */
const MIN_DAY_MS = 30_000;
const TICK_MS = 1000;
/** Größere Lücken entstehen, wenn das System die App anhält. Dann läuft auch die Übung nicht weiter. */
const MAX_TICK_MS = 2000;

export const dayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

function readHistory(): History {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (typeof stored !== 'object' || stored === null || Array.isArray(stored)) return {};
    return Object.fromEntries(
      Object.entries(stored).filter(([day, ms]) => /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(ms) && ms > 0)
    );
  } catch {
    return {};
  }
}

/** Alle Übungstage, die im Verlauf angezeigt werden. */
export function getTrainedDays(): History {
  return Object.fromEntries(Object.entries(readHistory()).filter(([, ms]) => ms >= MIN_DAY_MS));
}

function addTime(ms: number) {
  const history = readHistory();
  const today = dayKey(new Date());
  history[today] = Math.round((history[today] ?? 0) + ms);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (err) {
    console.warn('Übungszeit konnte nicht gespeichert werden:', err);
  }
}

/** Zählt die Zeit, solange die aufrufende Komponente angezeigt wird. Speichert laufend, damit auch ein Abbruch zählt. */
export function trackPracticeTime() {
  onMount(() => {
    let last = performance.now();
    function save() {
      const now = performance.now();
      addTime(Math.min(now - last, MAX_TICK_MS));
      last = now;
    }
    const interval = setInterval(save, TICK_MS);
    return () => {
      clearInterval(interval);
      save();
    };
  });
}
