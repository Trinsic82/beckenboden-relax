<script lang="ts">
  import AnimationStage from '$lib/AnimationStage.svelte';
  import { onDestroy, onMount } from 'svelte';
  import { announceDone, consumeInitialAudioPlayed, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { onComplete = () => {} } = $props();
  let side = $state<'left' | 'right'>('left');
  let repetition = $state(1);
  let stepLabel = $state(t[locale.value].prepareLeft);
  let step = $state<keyof typeof steps | undefined>();
  let cancelled = false;

  // Die Zeiten sind mindestens so lang wie die jeweilige Aufnahme.
  // Bei Änderungen durationSeconds in exercises.ts anpassen (Summe inkl. "fertig": ca. 130 s).
  const steps = {
    'hand-linker-rippenbogen': { label: 'prepareLeft', milliseconds: 4000 },
    'hand-rechter-rippenbogen': { label: 'prepareRight', milliseconds: 4000 },
    'tief-einatmen': { label: 'deepInhale', milliseconds: 4000 },
    'ausatmen-tiefer-eindruecken': { label: 'pressDeeper', milliseconds: 3200 },
    'halten-10-sekunden': { label: 'holdTen', milliseconds: 10000 },
    'seite-wechseln': { label: 'switchSide', milliseconds: 4000 }
  } as const;

  const wait = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

  async function command(key: keyof typeof steps, silent = false) {
    if (cancelled) return;
    const { label, milliseconds } = steps[key];
    stepLabel = t[locale.value][label];
    step = key;
    await Promise.all([silent ? undefined : playAudio(key, milliseconds + 2000), wait(milliseconds)]);
  }

  async function runSide(currentSide: 'left' | 'right', handAlreadyAnnounced = false) {
    if (cancelled) return;
    side = currentSide;
    repetition = 1;
    await command(currentSide === 'left' ? 'hand-linker-rippenbogen' : 'hand-rechter-rippenbogen', handAlreadyAnnounced);
    for (let currentRepetition = 1; currentRepetition <= 3; currentRepetition += 1) {
      if (cancelled) return;
      repetition = currentRepetition;
      await command('tief-einatmen');
      await command('ausatmen-tiefer-eindruecken');
      await command('halten-10-sekunden');
      if (cancelled) return;
      // Nur Text: Für die Pause gibt es noch keine Aufnahme.
      stepLabel = t[locale.value].shortPause;
      step = undefined;
      await wait(2000);
    }
  }

  async function run() {
    // Das Intro sagt die linke Handposition bereits an.
    await runSide('left', consumeInitialAudioPlayed('hand-linker-rippenbogen'));
    await command('seite-wechseln');
    await runSide('right');
    if (cancelled) return;
    stepLabel = t[locale.value].done;
    const completed = await announceDone();
    if (completed && !cancelled) onComplete();
  }

  onMount(() => {
    void run();
  });

  onDestroy(() => {
    cancelled = true;
    stopAllAudio();
  });
</script>

<AnimationStage label={stepLabel} time={`${t[locale.value].repetition} ${repetition} ${t[locale.value].of} 3 · ${side === 'left' ? t[locale.value].left : t[locale.value].right}`}>
  <div class="hands" class:pressing={step === 'ausatmen-tiefer-eindruecken'} class:holding={step === 'halten-10-sekunden'} class:inhaling={step === 'tief-einatmen'} aria-hidden="true">
    {#each ['left', 'right'] as hand}
      <div class="hand" class:active={side === hand}>
        <svg viewBox="0 0 100 100"><circle class="rail" cx="50" cy="50" r="47" /><circle class="hold" cx="50" cy="50" r="47" pathLength="100" /></svg>
        <span class="disc">{hand === 'left' ? 'L' : 'R'}</span>
      </div>
    {/each}
  </div>
</AnimationStage>

<style>
  .hands { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; }
  .hand { position: relative; width: 47%; aspect-ratio: 1; display: grid; place-items: center; }
  svg { position: absolute; inset: 0; transform: rotate(-90deg); }
  circle { fill: none; stroke-width: 4; }
  .rail { stroke: var(--fill); }
  .hold { stroke: var(--tension); stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 100; opacity: 0; }
  /* Der Ring füllt sich während der 10 Sekunden Halten (siehe steps). */
  .holding .active .hold { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset 10s linear; }
  .disc { display: grid; place-items: center; width: 76%; aspect-ratio: 1; border-radius: 50%; background: var(--fill); color: var(--label-2); font-family: var(--font-rounded); font-size: 15cqw; font-weight: 600; transition: transform 0.6s ease, background-color 0.3s ease; }
  .active .disc { background: var(--orb); color: var(--on-accent); }
  .inhaling .active .disc { transform: scale(1.08); transition-duration: 4s; }
  .pressing .active .disc, .holding .active .disc { background: var(--orb-tension); transform: scale(0.84); transition-duration: 3s; }
  @media (prefers-reduced-motion: reduce) { .hands .active .disc { transform: none; } }
</style>
