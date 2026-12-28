import type { SessionStep } from './session';

export const wishes = ['calm', 'breathe', 'move'] as const;
export type Wish = (typeof wishes)[number];

export const availableMinutes = [5, 10, 15] as const;
export type AvailableMinutes = (typeof availableMinutes)[number];

// Indizes in exercises.ts
const BELLY = 0;
const WAVE = 1;
const REVERSE_KEGEL = 2;
const BREATH_478 = 4;
const TRIGGER = 5;
const KNEES = 6;
const BOUNCE = 7;

const step = (index: number, seconds: number): SessionStep => ({ index, seconds });

/**
 * Feste Abläufe je Wunsch und verfügbarer Zeit, für alle gleich.
 *
 * - Die Zeit umfasst Intros, Vorbereitung und Schlussansage (je Übung ca. 11 bis 23 s).
 *   Die reine Übungszeit ist deshalb kürzer als 5, 10 oder 15 Minuten.
 * - Atemübungen dauern immer ein Vielfaches ihres Zyklus (siehe exercises.ts).
 * - Knie wackeln (Ansage "zwei Minuten") und Zwerchfell-Triggerung haben eine feste Dauer.
 * - Dieselbe Übung darf mehrmals vorkommen, aber nicht direkt hintereinander.
 */
const plans: Record<Wish, Record<AvailableMinutes, SessionStep[]>> = {
  calm: {
    5: [step(BELLY, 100), step(WAVE, 95), step(BREATH_478, 57)],
    10: [step(KNEES, 120), step(BELLY, 190), step(WAVE, 114), step(BREATH_478, 114)],
    15: [step(KNEES, 120), step(BELLY, 270), step(REVERSE_KEGEL, 165), step(WAVE, 152), step(BREATH_478, 114)]
  },
  breathe: {
    5: [step(BELLY, 110), step(REVERSE_KEGEL, 88), step(BREATH_478, 57)],
    10: [step(BELLY, 240), step(REVERSE_KEGEL, 198), step(BREATH_478, 114)],
    15: [step(TRIGGER, 130), step(BELLY, 330), step(REVERSE_KEGEL, 264), step(BREATH_478, 114)]
  },
  move: {
    5: [step(KNEES, 120), step(BOUNCE, 75), step(BELLY, 40)],
    10: [step(KNEES, 120), step(BOUNCE, 75), step(BELLY, 60), step(KNEES, 120), step(BELLY, 120)],
    15: [step(KNEES, 120), step(BOUNCE, 75), step(BELLY, 60), step(KNEES, 120), step(BOUNCE, 75), step(KNEES, 120), step(BELLY, 170)]
  }
};

export const getSuggestion = (wish: Wish, minutes: AvailableMinutes): SessionStep[] => plans[wish][minutes];
