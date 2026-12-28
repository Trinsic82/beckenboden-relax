<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { markInitialAudioPlayed, playAudio, stopAllAudio } from '$lib/audio';
  import { locale, skipIntros } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { title, description, introKey, firstAudioKey, nextHref } = $props();
  const introImageSrc = $derived(`/image/intro-${introKey}.png`);
  let imageMissing = $state(false);
  let started = $state(false);
  let cancelled = false;
  let autoStartTimeout: ReturnType<typeof setTimeout> | undefined;

  onMount(() => {
    if (skipIntros.value) {
      void goto(nextHref);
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
    void goto(nextHref);
  }
</script>

<div class="page">
  <h1>{title.replace(/^Übung \d+: |^Exercise \d+: /, '')}</h1>
  <p class="desc">{description}</p>
  {#if !imageMissing}
    <img class="intro-image" src={introImageSrc} alt={title} onerror={() => { imageMissing = true; }} />
  {/if}
  <button type="button" onclick={startExercise}>{t[locale.value].startExercise}</button>
</div>

<style>
  .page { min-height: 100vh; background: #0f172a; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding: 2rem 1rem; font-family: system-ui, sans-serif; }
  h1 { color: #f8fafc; font-size: 1.5rem; margin-bottom: 0.5rem; text-align: center; }
  .desc { color: #94a3b8; max-width: 320px; text-align: center; margin-bottom: 1.5rem; }
  .intro-image { width: min(70vw, 260px); max-height: 220px; object-fit: contain; border-radius: 18px; background: rgba(15, 23, 42, 0.5); box-shadow: 0 18px 40px rgba(15, 23, 42, 0.45); }
  button { margin-top: 2rem; border: 0; border-radius: 8px; background: #1e3a8a; color: #f8fafc; padding: 0.9rem 2rem; font: inherit; font-weight: 600; cursor: pointer; }
</style>