<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { exercises, exerciseName, type ExerciseCategory } from '$lib/exercises';
  import ExerciseIcon from '$lib/ExerciseIcon.svelte';
  import { unlockAudio, preloadAll } from '$lib/audio';
  import { setSelectedExerciseIndices } from '$lib/session';
  import { locale, skipIntros } from '$lib/locale.svelte';
  import { formatDuration, t } from '$lib/i18n';

  type ExerciseGroup = {
    category: ExerciseCategory;
    exercises: Array<(typeof exercises)[number] & { originalIndex: number }>;
  };

  let selectedIndices = $state<number[]>([]);

  const categoryOrder: ExerciseCategory[] = ['Trigger', 'Atmen', 'Lockern', 'Anspannung'];
  const categoryLabel = (category: ExerciseCategory) => ({
    Trigger: t[locale.value].categoryTrigger,
    Atmen: t[locale.value].categoryBreathing,
    Lockern: t[locale.value].categoryRelax,
    Anspannung: t[locale.value].categoryTension
  })[category];
  const totalSeconds = $derived(selectedIndices.reduce((total, index) => total + exercises[index].durationSeconds, 0));
  const totalLabel = $derived(formatDuration(totalSeconds, locale.value));
  const groups = $derived.by(() =>
    categoryOrder.map((category) => ({
      category,
      exercises: exercises
        .map((exercise, originalIndex) => ({ ...exercise, originalIndex }))
        .filter((exercise) => exercise.category === category)
    }))
  );

  onMount(() => {
    preloadAll();
  });

  function handleStart() {
    unlockAudio();
    if (selectedIndices.length === 0) return;
    setSelectedExerciseIndices(selectedIndices);
    void goto(skipIntros.value ? `/uebung-${selectedIndices[0] + 1}` : `/uebung-${selectedIndices[0] + 1}-intro`);
  }

  function toggleExercise(index: number) {
    selectedIndices = selectedIndices.includes(index)
      ? selectedIndices.filter((selectedIndex) => selectedIndex !== index)
      : [...selectedIndices, index];
  }
</script>

<div class="edge" aria-hidden="true"></div>
<div class="edge bottom" aria-hidden="true"></div>

<main>
  <nav>
    <a class="icon-button glass" href="/verlauf" aria-label={t[locale.value].history} title={t[locale.value].history}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15.5" rx="4" /><path d="M3.5 10h17M8 2.8v4M16 2.8v4" /><path d="m9 15 2.2 2.200 4-4.200" />
      </svg>
    </a>
    <a class="icon-button glass" href="/einstellungen" aria-label={t[locale.value].settings} title={t[locale.value].settings}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path d="M3.5 7.500h9M18.5 7.500h2M3.5 16.500h2M11.5 16.500h9" /><circle cx="15.5" cy="7.5" r="2.8" /><circle cx="8.5" cy="16.5" r="2.8" />
      </svg>
    </a>
  </nav>
  <h1 class="large-title">Beckenboden Relax</h1>
  <p class="hint">{t[locale.value].hint}</p>

  {#each groups as group}
    <section>
      <h2>{categoryLabel(group.category)}</h2>
      <ul>
        {#each group.exercises as exercise}
          {@const position = selectedIndices.indexOf(exercise.originalIndex) + 1}
          <li>
            <button class="row" class:selected={position > 0} type="button" aria-pressed={position > 0} onclick={() => toggleExercise(exercise.originalIndex)}>
              <span class="tile"><ExerciseIcon id={exercise.id} /></span>
              <span class="text">
                <span class="name">{exerciseName(exercise.title[locale.value])}</span>
                <span class="duration">{formatDuration(exercise.durationSeconds, locale.value)}</span>
              </span>
              <span class="mark">{position || ''}</span>
            </button>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</main>

<div class="dock glass">
  <p class="summary">
    <span>{selectedIndices.length} {selectedIndices.length === 1 ? t[locale.value].exercise : t[locale.value].exercises} {t[locale.value].selected}</span>
    <strong>{t[locale.value].total} {totalLabel}</strong>
  </p>
  <button class="btn prominent" type="button" disabled={selectedIndices.length === 0} onclick={handleStart}>{t[locale.value].startSession}</button>
</div>

<style>
  /* Blendet Inhalte aus, die unter die Statusleiste scrollen. */
  .edge { position: fixed; z-index: 1; inset: 0 0 auto; height: calc(var(--safe-top) + 8px); background: linear-gradient(var(--bg) 60%, transparent); pointer-events: none; }
  .edge.bottom { inset: auto 0 0; height: calc(var(--safe-bottom) + 90px); background: linear-gradient(transparent, var(--bg) 60%); }
  main { display: flex; flex-direction: column; max-width: var(--content-width); margin: 0 auto; padding: calc(var(--safe-top) + 8px) var(--margin) calc(var(--safe-bottom) + 170px); }
  nav { display: flex; justify-content: flex-end; gap: 10px; }
  .large-title { margin-top: 4px; }
  .hint { margin-top: 6px; color: var(--label-2); line-height: 1.35; }
  section { margin-top: 26px; }
  h2 { margin: 0 16px 8px; color: var(--label-2); font-size: var(--text-subhead); font-weight: 600; }
  ul { background: var(--bg-cell); border-radius: 24px; overflow: hidden; }
  li { position: relative; }
  li + li::before { content: ''; position: absolute; z-index: 1; top: 0; left: 68px; right: 16px; height: 1px; background: var(--separator); }
  .row { display: flex; align-items: center; gap: 14px; width: 100%; min-height: 66px; padding: 10px 16px 10px 14px; border: 0; background: none; text-align: left; cursor: pointer; transition: background-color 0.15s ease-out; }
  .row:active { background: var(--fill); }
  .row:focus-visible { outline-offset: -3px; border-radius: 24px; }
  .tile { flex: none; width: 40px; height: 40px; padding: 8px; border-radius: 12px; background: var(--fill); color: var(--accent); }
  .text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .name { font-weight: 500; overflow-wrap: anywhere; hyphens: auto; -webkit-hyphens: auto; }
  .selected .name { font-weight: 600; }
  .duration { color: var(--label-2); font-size: var(--text-subhead); font-variant-numeric: tabular-nums; }
  .mark { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border: 2px solid var(--label-2); border-radius: 50%; font-family: var(--font-rounded); font-size: 16px; line-height: 1; font-weight: 700; }
  .selected .mark { border-color: var(--accent); background: var(--accent); color: var(--on-accent); }

  .dock { position: fixed; z-index: 2; left: 50%; bottom: max(12px, var(--safe-bottom)); width: min(calc(100% - 24px), var(--content-width)); transform: translateX(-50%); padding: 14px; border-radius: 41px; }
  .summary { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; padding: 0 14px 10px; font-size: var(--text-subhead); font-variant-numeric: tabular-nums; }
  strong { font-weight: 600; }

  @media (prefers-reduced-motion: reduce) { .row { transition: none; } }
</style>
