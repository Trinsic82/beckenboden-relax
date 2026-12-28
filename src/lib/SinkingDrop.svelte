<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, untrack } from 'svelte';
  import { announceDone, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { contract = 3, hold = 3, exhale = 13, durationSeconds = 95, preparationLabel = '', onComplete = () => {} } = $props();
  const release = exhale;

  let phase = $state<'contract' | 'hold' | 'release'>('contract');
  let phaseSeconds = $state(untrack(() => contract));
  let elapsed = $state(0);
  let tension = $state(0);
  let hasStarted = false;
  let running = $state(false);
  let preparing = $state(true);
  let finished = $state(false);
  let cancelled = false;

  const rings = [1, 2, 3];
  const phaseLabel = { contract: 'gentlyTense', hold: 'hold', release: 'releaseAndSink' } as const;
  const phaseAudioKey = { contract: 'anspannen', hold: 'halten', release: 'loslassen' };

  function nextPhase() {
    if (phase === 'contract') {
      phase = 'hold';
      phaseSeconds = hold;
    } else if (phase === 'hold') {
      phase = 'release';
      phaseSeconds = release;
    } else {
      phase = 'contract';
      phaseSeconds = contract;
    }
    playAudio(phaseAudioKey[phase]);
  }

  $effect(() => {
    if (phase === 'contract') {
      requestAnimationFrame(() => requestAnimationFrame(() => { tension = 1; }));
    } else if (phase === 'release') {
      requestAnimationFrame(() => requestAnimationFrame(() => { tension = 0; }));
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

  const remaining = $derived(durationSeconds - elapsed);
  const minutes = $derived(Math.floor(remaining / 60));
  const seconds = $derived(remaining % 60);
  const transitionDuration = $derived(phase === 'contract' ? contract : phase === 'hold' ? 0.3 : release);

  onDestroy(() => {
    cancelled = true;
    stopAllAudio();
  });
</script>

<AnimationStage label={preparing ? preparationLabel : finished ? t[locale.value].done : t[locale.value][phaseLabel[phase]]} time={`${minutes}:${seconds.toString().padStart(2, '0')}`}>
  <div class="pool" style="--t: {tension}; --d: {transitionDuration}s;">
    {#each rings as ring}
      <span class="ripple" style="--r: {ring};"></span>
    {/each}
    <span class="drop"><span class="calm"></span><span class="tense"></span></span>
  </div>
</AnimationStage>

<style>
  /* --t: 1 = angespannt (oben, apricot), 0 = losgelassen (eingesunken, mint). */
  .pool { position: absolute; inset: 0; }
  .drop { position: absolute; left: 50%; top: 6%; width: 32%; height: 32%; margin-left: -16%; transform: translateY(calc((1 - var(--t)) * 150%)); transition: transform var(--d) ease-in-out; }
  .calm, .tense { position: absolute; inset: 0; border-radius: 50%; }
  .calm { background: var(--orb); }
  .tense { background: var(--orb-tension); opacity: var(--t); transition: opacity var(--d) ease-in-out; }
  .ripple { position: absolute; left: 50%; top: 70%; width: 40%; height: 13%; margin: -6.5% 0 0 -20%; border: 1.5px solid var(--accent); border-radius: 50%; opacity: calc((1 - var(--t)) * (0.9 - var(--r) * 0.2)); transform: scale(calc(0.6 + (1 - var(--t)) * var(--r) * 0.45)); transition: transform var(--d) ease-in-out, opacity var(--d) ease-in-out; }
  @media (prefers-reduced-motion: reduce) {
    .drop { transform: translateY(75%); }
    .ripple { transform: scale(calc(0.6 + var(--r) * 0.45)); }
  }
</style>
