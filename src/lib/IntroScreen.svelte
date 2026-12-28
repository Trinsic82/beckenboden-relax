<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { markInitialAudioPlayed, playAudio, stopAllAudio } from '$lib/audio';
  import ExerciseIcon from '$lib/ExerciseIcon.svelte';
  import ExerciseFigure, { hasFigure } from '$lib/figures/ExerciseFigure.svelte';
  import { exerciseName } from '$lib/exercises';
  import { locale, skipIntros } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { title, description, introKey, firstAudioKey, nextHref } = $props();
  const introImageSrc = $derived(`/image/intro-${introKey}.png`);
  let imageLoaded = $state(false);
  let started = $state(false);
  let cancelled = false;
  let autoStartTimeout: ReturnType<typeof setTimeout> | undefined;

  onMount(() => {
    if (skipIntros.value) {
      void goto(nextHref + page.url.search);
      return;
    }
    playAudio(`intro-${introKey}`).then((result) => {
      if (started || cancelled || result === 'stopped') return;
      // Ohne Ansage (z. B. fehlende englische Datei) Zeit zum Lesen lassen.
      const delay = result === 'ended' ? 1000 : Math.max(6000, description.length * 70);
      autoStartTimeout = setTimeout(() => {
        if (!cancelled) startExercise();
      }, delay);
    });
  });

  onDestroy(() => {
    cancelled = true;
    if (autoStartTimeout) clearTimeout(autoStartTimeout);
    stopAllAudio();
  });

  function startExercise() {
    if (started) return;
    started = true;
    if (autoStartTimeout) {
      clearTimeout(autoStartTimeout);
      autoStartTimeout = undefined;
    }
    markInitialAudioPlayed(firstAudioKey);
    void goto(nextHref + page.url.search);
  }
</script>

<main>
  <a class="icon-button glass" href="/" aria-label={t[locale.value].end}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
  </a>
  <div class="content">
    <div class="visual">
      {#if hasFigure(introKey)}
        <ExerciseFigure id={introKey} />
      {:else}
        {#if !imageLoaded}
          <div class="emblem">
            <span class="ring outer"></span><span class="ring"></span>
            <span class="orb"><span class="glyph"><ExerciseIcon id={introKey} /></span></span>
          </div>
        {/if}
        <img class:loaded={imageLoaded} src={introImageSrc} alt="" onload={() => { imageLoaded = true; }} />
      {/if}
    </div>
    <h1>{exerciseName(title)}</h1>
    <p>{description}</p>
  </div>
  <button class="btn prominent pinned" type="button" onclick={startExercise}>{t[locale.value].startExercise}</button>
</main>

<style>
  main { min-height: 100vh; min-height: 100dvh; max-width: var(--content-width); margin: 0 auto; display: flex; flex-direction: column; padding: calc(var(--safe-top) + 8px) var(--margin) calc(var(--safe-bottom) + 16px); }
  .icon-button { align-self: flex-end; }
  .content { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px 0 28px; text-align: center; }
  .visual { position: relative; width: min(78vw, 40dvh, 340px); aspect-ratio: 1; }
  /* Hochformat-Bilder werden quadratisch auf Brustkorb/Bauch beschnitten. */
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 54%; border-radius: 28px; opacity: 0; }
  img.loaded { opacity: 1; }
  .emblem { position: absolute; inset: 0; display: grid; place-items: center; }
  .emblem > span { grid-area: 1 / 1; border-radius: 50%; }
  .orb { width: 52%; height: 52%; display: grid; place-items: center; background: var(--orb); color: var(--on-accent); }
  .glyph { width: 50%; height: 50%; }
  .ring { width: 68%; height: 68%; border: 1.5px solid var(--accent); opacity: 0.55; }
  .ring.outer { width: 86%; height: 86%; opacity: 0.25; }
  h1 { margin-top: 28px; font-size: var(--text-title-1); line-height: 1.2; font-weight: 700; }
  p { margin-top: 10px; max-width: 24rem; color: var(--label-2); line-height: 1.4; text-wrap: pretty; }

  @media (orientation: landscape) and (max-height: 500px) {
    .content { display: grid; grid-template-columns: auto 1fr; column-gap: 32px; align-items: center; text-align: left; }
    .visual { grid-row: 1 / 3; width: 44dvh; }
    h1 { align-self: end; margin: 0; }
    p { align-self: start; }
  }
</style>
