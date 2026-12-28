<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { announceDone, consumeInitialAudioPlayed, playAudio, stopAllAudio } from '$lib/audio';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { onComplete = () => {} } = $props();
  let side = $state<'left' | 'right'>('left');
  let repetition = $state(1);
  let stepLabel = $state(t[locale.value].prepareLeft);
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

<div class="wrapper">
  <div class="hands" aria-hidden="true"><span class:left={side === 'left'}>L</span><span class:right={side === 'right'}>R</span></div>
  <p class="label">{stepLabel}</p>
  <p class="counter">{t[locale.value].repetition} {repetition} {t[locale.value].of} 3 · {side === 'left' ? t[locale.value].left : t[locale.value].right}</p>
</div>

<style>
  .wrapper { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1.25rem; min-height:260px; color:#e2e8f0; text-align:center; }
  .hands { display:flex; gap:1rem; }
  .hands span { display:grid; place-items:center; width:76px; height:76px; border:2px solid #334155; border-radius:50%; color:#64748b; font-size:1.5rem; transition:all .3s ease; }
  .hands .left { border-color:#67e8f9; background:#155e75; color:#f0fdfa; transform:scale(1.12); }
  .hands .right { border-color:#fbbf24; background:#92400e; color:#fffbeb; transform:scale(1.12); }
  .label { font-size:1.3rem; font-weight:500; }
  .counter { color:#94a3b8; font-size:.9rem; }
</style>