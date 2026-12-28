const cache: Record<string, HTMLAudioElement> = {};
let player: HTMLAudioElement | undefined;
let stopActivePlayback: (() => void) | undefined;
let playbackSession = 0;
const INITIAL_AUDIO_STORAGE_KEY = 'beckenboden-relax-initial-audio';
import { locale } from './locale.svelte';

const ALL_KEYS = [
  'einatmen',
  'ausatmen',
  'halten',
  'anspannen',
  'loslassen',
  'fertig',
  'tick',
  'hand-linker-rippenbogen',
  'hand-rechter-rippenbogen',
  'leicht-eindruecken',
  'tief-einatmen',
  'ausatmen-tiefer-eindruecken',
  'halten-10-sekunden',
  'seite-wechseln',
  'intro-zwerchfell-triggern',
  'intro-knie-wackeln',
  'intro-becken-trampolin',
  'intro-zwerchfellatmung',
  'intro-wellen-loslassen',
  'intro-reverse-kegel',
  'intro-anspannen-loslassen',
  'intro-4-7-8-atmung'
];

function getAudio(key: string): HTMLAudioElement {
  const cacheKey = `${locale.value}-${key}`;
  let audio = cache[cacheKey];
  if (!audio) {
    audio = new Audio(`/audio/${locale.value}/${key}.mp3`);
    audio.preload = 'auto';
    cache[cacheKey] = audio;
  }
  return audio;
}

function getPlayer(): HTMLAudioElement {
  if (!player) {
    player = new Audio();
    player.preload = 'auto';
  }
  return player;
}

export function preloadAll() {
  if (typeof window === 'undefined') return;
  for (const key of ALL_KEYS) {
    getAudio(key).load();
  }
}

export function stopAllAudio() {
  playbackSession += 1;
  stopActivePlayback?.();

  if (typeof window === 'undefined') return;
  if (player) {
    player.pause();
    player.currentTime = 0;
    player.src = '';
    player.load();
  }
}

/**
 * ended   = Ansage lief durch (oder wurde von der nächsten Ansage abgelöst)
 * failed  = Datei fehlt, Autoplay blockiert oder Zeitlimit erreicht
 * stopped = per stopAllAudio() abgebrochen (z. B. "Beenden")
 */
export type PlaybackResult = 'ended' | 'failed' | 'stopped';

/** Mit maxWaitMs läuft der Aufrufer auch dann weiter, wenn der Browser die Wiedergabe anhält. */
export function playAudio(key: string, maxWaitMs?: number): Promise<PlaybackResult> {
  if (typeof window === 'undefined') return Promise.resolve('failed');

  const session = playbackSession;

  return new Promise((resolve) => {
    stopActivePlayback?.();
    const audio = getPlayer();
    audio.pause();
    audio.currentTime = 0;
    audio.src = `/audio/${locale.value}/${key}.mp3`;
    audio.volume = 1;

    let timeout: ReturnType<typeof setTimeout> | undefined;
    const onEnded = () => finish('ended');
    const onError = () => finish('failed');
    const onReplaced = () => finish('ended');
    const finish = (result: PlaybackResult) => {
      clearTimeout(timeout);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      if (stopActivePlayback === onReplaced) stopActivePlayback = undefined;
      resolve(session === playbackSession ? result : 'stopped');
    };
    stopActivePlayback = onReplaced;
    if (maxWaitMs !== undefined) timeout = setTimeout(onError, maxWaitMs);
    audio.addEventListener('ended', onEnded, { once: true });
    audio.addEventListener('error', onError, { once: true });

    audio.load();
    audio.play().catch(onError);
  });
}

/** Schlussansage. Liefert false, wenn die Übung währenddessen beendet wurde. */
export async function announceDone(): Promise<boolean> {
  return (await playAudio('fertig', 5000)) !== 'stopped';
}

export function markInitialAudioPlayed(key: string) {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(INITIAL_AUDIO_STORAGE_KEY, key);
  }
}

export function consumeInitialAudioPlayed(key: string): boolean {
  if (typeof window === 'undefined') return false;
  if (sessionStorage.getItem(INITIAL_AUDIO_STORAGE_KEY) !== key) return false;

  sessionStorage.removeItem(INITIAL_AUDIO_STORAGE_KEY);
  return true;
}

export function unlockAudio() {
  if (typeof window === 'undefined') return;
  const a = getPlayer();
  const source = `/audio/${locale.value}/einatmen.mp3`;
  a.src = source;
  a.volume = 0;
  a.load();
  a.play()
    .then(() => {
      if (!a.src.endsWith(source)) return;
      a.pause();
      a.currentTime = 0;
      a.volume = 1;
    })
    .catch(() => {
      if (a.src.endsWith(source)) a.volume = 1;
    });
}