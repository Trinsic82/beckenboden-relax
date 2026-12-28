<script lang="ts">
  import { onMount, untrack, type Snippet } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { stopAllAudio } from '$lib/audio';
  import { exercises, exerciseName } from '$lib/exercises';
  import { trackPracticeTime } from '$lib/history';
  import { t } from '$lib/i18n';
  import { locale } from '$lib/locale.svelte';
  import { defaultStep, getSessionPlan, getStepHref, getStepPosition } from '$lib/session';
  import SessionProgress from '$lib/SessionProgress.svelte';
  import { setupWakeLock } from '$lib/wakeLock';

  let { index, animation }: { index: number; animation: Snippet<[() => void, number]> } = $props();
  const exercise = $derived(exercises[index]);
  // Bleibt für die Dauer der Übung fest, auch wenn beim Weiterschalten die Adresse wechselt.
  const position = untrack(() => getStepPosition(index, page.url));
  const { seconds } = getSessionPlan()[position] ?? untrack(() => defaultStep(index));

  onMount(() => setupWakeLock());
  trackPracticeTime();

  function complete() {
    stopAllAudio();
    void goto(getStepHref(position + 1));
  }

  function end() {
    stopAllAudio();
    void goto('/');
  }
</script>

<main>
  <SessionProgress {position} {seconds} />
  <h1>{exerciseName(exercise.title[locale.value])}</h1>
  <p class="desc">{exercise.description[locale.value]}</p>
  {@render animation(complete, seconds)}
  <button class="btn pinned" type="button" onclick={end}>{t[locale.value].end}</button>
</main>

<style>
  main { min-height: 100vh; min-height: 100dvh; max-width: var(--content-width); margin: 0 auto; display: flex; flex-direction: column; align-items: center; padding: calc(var(--safe-top) + 12px) var(--margin) calc(var(--safe-bottom) + 16px); }
  h1 { margin-top: 20px; font-size: var(--text-title-2); line-height: 1.25; font-weight: 700; text-align: center; }
  .desc { margin-top: 6px; max-width: 24rem; color: var(--label-2); font-size: var(--text-subhead); line-height: 1.35; text-align: center; text-wrap: pretty; }
</style>
