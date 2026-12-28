import { browser } from '$app/environment';
import { NOTICE_VERSION } from './legal';

const HIDDEN_KEY = 'beckenboden-notice-hidden';

/** Gespeichert wird die Textfassung, damit ein geänderter Hinweis wieder erscheint. */
export const noticeHidden = $state({ value: browser && localStorage.getItem(HIDDEN_KEY) === String(NOTICE_VERSION) });

let shownThisStart = false;

export function changeNoticeHidden(hidden: boolean) {
  noticeHidden.value = hidden;
  if (hidden) localStorage.setItem(HIDDEN_KEY, String(NOTICE_VERSION));
  else localStorage.removeItem(HIDDEN_KEY);
}

/** Liefert höchstens einmal je App-Start true, nicht bei jeder Rückkehr zur Startseite. */
export function takeStartNotice(): boolean {
  if (noticeHidden.value || shownThisStart) return false;
  shownThisStart = true;
  return true;
}
