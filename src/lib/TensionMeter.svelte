<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, untrack } from 'svelte';
  import { announceDone, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { contract = 4, hold = 2, exhale = 9, durationSeconds = 90, preparationLabel = '', onComplete = () => {} } = $props();
  const release = exhale;

  let phase = $state<'contract' | 'hold' | 'release'>('contract');
  let phaseSeconds = $state(untrack(() => contract));
  let elapsed = $state(0);
  let fill = $state(0);
  let hasStarted = false;
  let running = $state(false);
  let preparing = $state(true);
  let finished = $state(false);
  let cancelled = false;

  const phaseLabel = { contract: 'tense', hold: 'hold', release: 'relax' } as const;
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
      requestAnimationFrame(() => requestAnimationFrame(() => { fill = 100; }));
    } else if (phase === 'release') {
      requestAnimationFrame(() => requestAnimationFrame(() => { fill = 0; }));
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
  const transitionDuration = $derived(phase === 'contract' ? contract : phase === 'hold' ? 0.2 : release);

  onDestroy(() => {
    cancelled = true;
    stopAllAudio();
  });
</script>

<AnimationStage label={preparing ? preparationLabel : finished ? t[locale.value].done : t[locale.value][phaseLabel[phase]]} time={`${minutes}:${seconds.toString().padStart(2, '0')}`}>
  <div class="meter">
    <div class="fill" style="transform: scaleY({fill / 100}); transition-duration: {transitionDuration}s;"></div>
  </div>
</AnimationStage>

<style>
  .meter { position: absolute; left: 50%; top: 0; width: 34%; height: 100%; margin-left: -17%; border-radius: 17cqw; overflow: hidden; background: var(--fill); }
  .fill { position: absolute; inset: 0; background: linear-gradient(to top, var(--tension-deep), var(--tension)); transform-origin: bottom; transition-property: transform; transition-timing-function: ease-in-out; }
</style>
