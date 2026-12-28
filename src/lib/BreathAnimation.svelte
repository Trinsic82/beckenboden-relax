<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, untrack } from 'svelte';
  import { announceDone, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { inhale = 4, hold = 0, exhale = 6, durationSeconds = 180, preparationLabel = '', onComplete = () => {} } = $props();

  let phase = $state<'inhale' | 'hold' | 'exhale'>('inhale');
  let phaseSeconds = $state(untrack(() => inhale));
  let elapsed = $state(0);
  let scale = $state(0.6);
  let hasStarted = false;
  let running = $state(false);
  let preparing = $state(true);
  let finished = $state(false);
  let cancelled = false;

  const rings = [1, 2, 3, 4, 5];
  const phaseLabel = { inhale: 'inhale', hold: 'hold', exhale: 'exhale' } as const;
  const phaseAudioKey = { inhale: 'einatmen', hold: 'halten', exhale: 'ausatmen' };

  function nextPhase() {
    if (cancelled) return;
    if (phase === 'inhale') {
      phase = hold > 0 ? 'hold' : 'exhale';
      phaseSeconds = hold > 0 ? hold : exhale;
    } else if (phase === 'hold') {
      phase = 'exhale';
      phaseSeconds = exhale;
    } else {
      phase = 'inhale';
      phaseSeconds = inhale;
    }
    if (!cancelled) playAudio(phaseAudioKey[phase]);
  }

  $effect(() => {
    if (phase === 'inhale') {
      requestAnimationFrame(() => requestAnimationFrame(() => { scale = 1; }));
    } else if (phase === 'exhale') {
      requestAnimationFrame(() => requestAnimationFrame(() => { scale = 0.6; }));
    }
  });

  $effect(() => {
    if (!hasStarted) {
      hasStarted = true;
      setTimeout(() => {
        if (cancelled) return;
        preparing = false;
        void playAudio(phaseAudioKey[phase]);
        running = true;
      }, 1000);
    }
  });

  $effect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      if (cancelled) {
        clearInterval(tick);
        return;
      }
      elapsed += 1;
      phaseSeconds -= 1;
      if (elapsed >= durationSeconds) {
        clearInterval(tick);
        finished = true;
        void announceDone().then((completed) => {
          if (completed && !cancelled) onComplete();
        });
        return;
      }
      if (phaseSeconds <= 0) nextPhase();
    }, 1000);
    return () => clearInterval(tick);
  });

  onDestroy(() => {
    cancelled = true;
    stopAllAudio();
  });

  const remaining = $derived(durationSeconds - elapsed);
  const minutes = $derived(Math.floor(remaining / 60));
  const seconds = $derived(remaining % 60);
</script>

<AnimationStage label={preparing ? preparationLabel : finished ? t[locale.value].done : t[locale.value][phaseLabel[phase]]} time={`${minutes}:${seconds.toString().padStart(2, '0')}`}>
  <div class="breath" style="--s: {scale}; --d: {phase === 'inhale' ? inhale : phase === 'hold' ? 0.3 : exhale}s;">
    {#each rings as ring}
      <span class="ring" style="--r: {ring}; opacity: {0.75 - ring * 0.12};"></span>
    {/each}
    <span class="orb"></span>
  </div>
</AnimationStage>

<style>
  /* --s läuft von 0,6 (ausgeatmet) bis 1 (eingeatmet). Die Ringe fächern sich dabei auf. */
  .breath { position: absolute; inset: 0; display: grid; place-items: center; }
  .breath span { grid-area: 1 / 1; border-radius: 50%; transition: transform var(--d) ease-in-out, opacity var(--d) ease-in-out; }
  .orb { width: 58%; height: 58%; background: var(--orb); transform: scale(var(--s)); }
  .ring { width: 58%; height: 58%; border: 1.5px solid var(--accent); transform: scale(calc(var(--s) + (var(--s) - 0.5) * var(--r) * 0.28)); }
  @media (prefers-reduced-motion: reduce) {
    .orb { transform: none; opacity: calc((var(--s) - 0.4) / 0.6); }
    .ring { transform: scale(calc(1 + var(--r) * 0.14)); }
  }
</style>
