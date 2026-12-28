<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, onMount } from 'svelte';
  import { announceDone, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { tempoMs = 480, durationSeconds = 75, preparationLabel = '', onComplete = () => {} } = $props();
  let position = $state<'up' | 'down'>('down');
  let elapsed = $state(0);
  let running = $state(false);
  let cancelled = false;
  let interval: ReturnType<typeof setInterval>;

  function start() {
    if (running || cancelled) return;
    running = true;
    playAudio('tick');
    interval = setInterval(() => {
      if (cancelled) {
        clearInterval(interval);
        return;
      }
      position = position === 'up' ? 'down' : 'up';
      elapsed += tempoMs / 1000;
      playAudio('tick');
      if (elapsed >= durationSeconds) {
        clearInterval(interval);
        void announceDone().then((completed) => {
          if (completed && !cancelled) onComplete();
        });
      }
    }, tempoMs);
  }

  onMount(() => {
    setTimeout(() => {
      if (!cancelled) start();
    }, 1000);
  });

  onDestroy(() => {
    cancelled = true;
    clearInterval(interval);
    stopAllAudio();
  });
  const remaining = $derived(Math.max(durationSeconds - elapsed, 0));
</script>

<AnimationStage label={elapsed === 0 ? preparationLabel : position === 'up' ? t[locale.value].pelvisUp : t[locale.value].pelvisDown} time={`${Math.floor(remaining / 60)}:${Math.floor(remaining % 60).toString().padStart(2, '0')}`}>
  <div class="bounce" class:up={position === 'up'}>
    <span class="orb"></span>
    <span class="mat"></span>
  </div>
</AnimationStage>

<style>
  .bounce { position: absolute; inset: 0; }
  .orb { position: absolute; left: 50%; bottom: 14%; width: 40%; height: 40%; margin-left: -20%; border-radius: 50%; background: var(--orb); transition: transform 0.25s ease; }
  .mat { position: absolute; left: 12%; right: 12%; bottom: 8%; height: 3%; border-radius: 2cqw; background: var(--accent); opacity: 0.8; transition: transform 0.25s ease, opacity 0.25s ease; }
  .up .orb { transform: translateY(-100%); }
  .up .mat { transform: scaleX(0.6); opacity: 0.35; }
  @media (prefers-reduced-motion: reduce) { .orb, .mat { transition: none; } }
</style>
