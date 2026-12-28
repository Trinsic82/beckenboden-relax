<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import { goto } from '$app/navigation';
  import { stopAllAudio } from '$lib/audio';
  import { exercises, exerciseName } from '$lib/exercises';
  import { trackPracticeTime } from '$lib/history';
  import { t } from '$lib/i18n';
  import { locale } from '$lib/locale.svelte';
  import { getNextExerciseHref } from '$lib/session';
  import SessionProgress from '$lib/SessionProgress.svelte';
  import { setupWakeLock } from '$lib/wakeLock';

  let { index, animation }: { index: number; animation: Snippet<[() => void]> } = $props();
  const exercise = $derived(exercises[index]);

  onMount(() => setupWakeLock());
  trackPracticeTime();

  function complete() {
    stopAllAudio();
    void goto(getNextExerciseHref(index));
  }

  function end() {
    stopAllAudio();
    void goto('/');
  }
</script>

<main>
  <SessionProgress {index} />
  <h1>{exerciseName(exercise.title[locale.value])}</h1>
  <p class="desc">{exercise.description[locale.value]}</p>
  {@render animation(complete)}
  <button class="btn pinned" type="button" onclick={end}>{t[locale.value].end}</button>
</main>

<style>
  main { min-height: 100vh; min-height: 100dvh; max-width: var(--content-width); margin: 0 auto; display: flex; flex-direction: column; align-items: center; padding: calc(var(--safe-top) + 12px) var(--margin) calc(var(--safe-bottom) + 16px); }
  h1 { margin-top: 20px; font-size: var(--text-title-2); line-height: 1.25; font-weight: 700; text-align: center; }
  .desc { margin-top: 6px; max-width: 24rem; color: var(--label-2); font-size: var(--text-subhead); line-height: 1.35; text-align: center; text-wrap: pretty; }
</style>
