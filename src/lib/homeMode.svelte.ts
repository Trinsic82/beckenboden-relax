import { browser } from '$app/environment';

/** auto = zwei Fragen führen zum Ablauf, manual = Auswahl aus allen Übungen */
export type HomeMode = 'auto' | 'manual';

const OPEN_AUTO_KEY = 'beckenboden-open-auto';

/** Einstellung: Mit welcher Ansicht die App startet. Ohne gespeicherten Wert mit den Fragen. */
export const openWithAuto = $state({ value: !browser || localStorage.getItem(OPEN_AUTO_KEY) !== 'false' });

/** Aktuelle Ansicht. Bleibt bis zum nächsten App-Start erhalten, auch nach einer Session. */
export const homeMode = $state<{ value: HomeMode }>({ value: openWithAuto.value ? 'auto' : 'manual' });

export function changeOpenWithAuto(enabled: boolean) {
  openWithAuto.value = enabled;
  homeMode.value = enabled ? 'auto' : 'manual';
  localStorage.setItem(OPEN_AUTO_KEY, String(enabled));
}
