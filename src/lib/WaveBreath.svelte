<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, untrack } from 'svelte';
  import { announceDone, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { inhale = 4, hold = 0, exhale = 7, durationSeconds = 88, preparationLabel = '', onComplete = () => {} } = $props();

  let phase = $state<'inhale' | 'hold' | 'exhale'>('inhale');
  let phaseSeconds = $state(untrack(() => inhale));
  let elapsed = $state(0);
  let amplitude = $state(0.25);
  let hasStarted = false;
  let running = $state(false);
  let preparing = $state(true);
  let finished = $state(false);
  let cancelled = false;

  const phaseLabel = { inhale: 'inhale', hold: 'hold', exhale: 'exhale' } as const;
  const phaseAudioKey = { inhale: 'einatmen', hold: 'halten', exhale: 'ausatmen' };
  const bars = [0, 1, 2, 3, 4, 5, 6];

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
      requestAnimationFrame(() => requestAnimationFrame(() => { amplitude = 1; }));
    } else if (phase === 'exhale') {
      requestAnimationFrame(() => requestAnimationFrame(() => { amplitude = 0.25; }));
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
  const transitionDuration = $derived(phase === 'inhale' ? inhale : phase === 'hold' ? 0.3 : exhale);

  function barHeight(i: number) {
    const factors = [0.4, 0.7, 1, 0.85, 1, 0.7, 0.4];
    return 14 + factors[i] * amplitude * 72;
  }
</script>

<AnimationStage label={preparing ? preparationLabel : finished ? t[locale.value].done : t[locale.value][phaseLabel[phase]]} time={`${minutes}:${seconds.toString().padStart(2, '0')}`}>
  <div class="wave">
    {#each bars as i}
      <div class="bar" style="height: {barHeight(i)}%; transition-duration: {transitionDuration}s;"></div>
    {/each}
  </div>
</AnimationStage>

<style>
  .wave { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 5%; }
  .bar { width: 8.5%; border-radius: 5cqw; background: linear-gradient(to top, var(--blue), var(--accent)); transition-property: height; transition-timing-function: ease-in-out; }
</style>
