<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, onMount } from 'svelte';
  import { announceDone, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { tempoMs = 880, durationSeconds = 120, preparationLabel = '', onComplete = () => {} } = $props();
  let position = $state<'left' | 'right'>('left');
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
      position = position === 'left' ? 'right' : 'left';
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

<AnimationStage label={elapsed === 0 ? preparationLabel : position === 'left' ? t[locale.value].kneeLeft : t[locale.value].kneeRight} time={`${Math.floor(remaining / 60)}:${Math.floor(remaining % 60).toString().padStart(2, '0')}`}>
  <div class="track" class:right={position === 'right'}>
    <span class="end"></span><span class="end"></span>
    <span class="orb"></span>
  </div>
</AnimationStage>

<style>
  .track { position: absolute; left: 0; top: 50%; width: 100%; height: 34%; margin-top: -17%; padding: 0 3cqw; display: flex; align-items: center; justify-content: space-between; border-radius: 17cqw; background: var(--fill); }
  .end { width: 28cqw; height: 82%; border: 1.5px solid var(--accent); border-radius: 50%; opacity: 0.45; }
  .orb { position: absolute; left: 3cqw; width: 28cqw; height: 82%; border-radius: 50%; background: var(--orb); transition: transform 0.4s ease; }
  .right .orb { transform: translateX(66cqw); }
  @media (prefers-reduced-motion: reduce) { .orb { transition: none; } }
</style>
