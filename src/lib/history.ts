import { onMount } from 'svelte';

/** Übungszeit in Millisekunden je Kalendertag (Ortszeit, "JJJJ-MM-TT"). Liegt nur auf dem Gerät. */
export type History = Record<string, number>;

const STORAGE_KEY = 'beckenboden-history';
/** Kürzere Tage gelten als versehentlich gestartet und erscheinen nicht im Verlauf. */
const MIN_DAY_MS = 30_000;
const MAX_DAY_MS = 24 * 60 * 60 * 1000;
const BACKUP_APP = 'beckenboden-relax';
const TICK_MS = 1000;
/** Größere Lücken entstehen, wenn das System die App anhält. Dann läuft auch die Übung nicht weiter. */
const MAX_TICK_MS = 2000;

export const dayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const isDay = (day: string) => /^\d{4}-\d{2}-\d{2}$/.test(day) && dayKey(new Date(`${day}T12:00:00`)) === day;

/** Behält nur gültige Tage mit plausibler Dauer. */
function cleanHistory(value: unknown): History {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(([day, ms]) => isDay(day) && Number.isFinite(ms) && ms > 0 && ms <= MAX_DAY_MS)
  );
}

function readHistory(): History {
  try {
    return cleanHistory(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'));
  } catch {
    return {};
  }
}

/** Alle Übungstage, die im Verlauf angezeigt werden. */
export function getTrainedDays(): History {
  return Object.fromEntries(Object.entries(readHistory()).filter(([, ms]) => ms >= MIN_DAY_MS));
}

function writeHistory(history: History): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    return true;
  } catch (err) {
    console.warn('Verlauf konnte nicht gespeichert werden:', err);
    return false;
  }
}

export const createBackup = () => JSON.stringify({ app: BACKUP_APP, version: 1, days: readHistory() });

/**
 * Führt eine Sicherung mit dem Verlauf zusammen und gibt die Zahl der geänderten Tage zurück.
 * Je Tag gilt die längere Zeit: Nichts geht verloren, und mehrfaches Einlesen zählt nicht doppelt.
 */
export function restoreBackup(text: string): number | 'invalid' | 'failed' {
  let days: History;
  try {
    // Text aus Notizen oder Mails kann typografische Anführungszeichen enthalten.
    const backup = JSON.parse(text.replace(/[“”„]/g, '"').trim());
    if (backup?.app !== BACKUP_APP || backup.version !== 1) return 'invalid';
    days = cleanHistory(backup.days);
  } catch {
    return 'invalid';
  }

  const history = readHistory();
  const changed = Object.entries(days).filter(([day, ms]) => ms > (history[day] ?? 0));
  if (changed.length === 0) return 0;
  return writeHistory({ ...history, ...Object.fromEntries(changed) }) ? changed.length : 'failed';
}

function addTime(ms: number) {
  const history = readHistory();
  const today = dayKey(new Date());
  history[today] = Math.round((history[today] ?? 0) + ms);
  writeHistory(history);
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
