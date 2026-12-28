<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { goto, pushState } from '$app/navigation';
  import { page } from '$app/state';
  import { exercises, exerciseName, type ExerciseCategory } from '$lib/exercises';
  import ExerciseIcon from '$lib/ExerciseIcon.svelte';
  import NoticeDialog from '$lib/NoticeDialog.svelte';
  import { takeStartNotice } from '$lib/notice.svelte';
  import { unlockAudio, preloadAll } from '$lib/audio';
  import { defaultStep, startSession, sumSeconds, type SessionStep } from '$lib/session';
  import { availableMinutes, getSuggestion, wishes, type AvailableMinutes, type Wish } from '$lib/suggestions';
  import { locale } from '$lib/locale.svelte';
  import { formatDuration, t } from '$lib/i18n';

  type ExerciseGroup = {
    category: ExerciseCategory;
    exercises: Array<(typeof exercises)[number] & { originalIndex: number }>;
  };

  let manualPlan = $state.raw<SessionStep[]>([]);
  let wish = $state<Wish | undefined>();
  let minutes = $state<AvailableMinutes | undefined>();
  let noticeDialog: NoticeDialog;

  /** Eigene Auswahl statt der beiden Fragen. Liegt im Browserverlauf, damit auch die Zurück-Geste funktioniert. */
  const manual = $derived(page.state.manualSelection === true);
  const suggestion = $derived(wish && minutes ? getSuggestion(wish, minutes) : []);
  const plan = $derived(manual ? manualPlan : suggestion);

  const wishLabels = { calm: 'wishCalm', breathe: 'wishBreathe', move: 'wishMove' } as const;

  const categoryOrder: ExerciseCategory[] = ['Trigger', 'Atmen', 'Lockern', 'Anspannung'];
  const categoryLabel = (category: ExerciseCategory) => ({
    Trigger: t[locale.value].categoryTrigger,
    Atmen: t[locale.value].categoryBreathing,
    Lockern: t[locale.value].categoryRelax,
    Anspannung: t[locale.value].categoryTension
  })[category];
  const totalSeconds = $derived(sumSeconds(plan));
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
    if (takeStartNotice()) noticeDialog.open();
  });

  function handleStart() {
    unlockAudio();
    if (plan.length === 0) return;
    void goto(startSession(plan));
  }

  function toggleExercise(index: number) {
    manualPlan = manualPlan.some((step) => step.index === index)
      ? manualPlan.filter((step) => step.index !== index)
      : [...manualPlan, defaultStep(index)];
  }

  async function openManual(startWith?: SessionStep[]) {
    if (startWith) manualPlan = startWith;
    pushState('', { manualSelection: true });
    await tick();
    window.scrollTo(0, 0);
  }
</script>

<div class="edge" aria-hidden="true"></div>
<div class="edge bottom" aria-hidden="true"></div>

{#snippet chevron()}
  <svg class="chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
{/snippet}

<main>
  <nav>
    {#if manual}
      <button class="icon-button glass back" type="button" aria-label={t[locale.value].back} onclick={() => history.back()}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
      </button>
    {/if}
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

  {#if manual}
    <h1 class="large-title">{t[locale.value].chooseYourself}</h1>
    <p class="hint">{t[locale.value].hint}</p>

    {#each groups as group}
      <section>
        <h2>{categoryLabel(group.category)}</h2>
        <ul>
          {#each group.exercises as exercise}
            {@const position = plan.findIndex((step) => step.index === exercise.originalIndex) + 1}
            {@const steps = plan.filter((step) => step.index === exercise.originalIndex)}
            <li>
              <button class="row" class:selected={position > 0} type="button" aria-pressed={position > 0} onclick={() => toggleExercise(exercise.originalIndex)}>
                <span class="tile"><ExerciseIcon id={exercise.id} /></span>
                <span class="text">
                  <span class="name">{exerciseName(exercise.title[locale.value])}</span>
                  <span class="duration">{formatDuration(steps.length > 0 ? sumSeconds(steps) : exercise.durationSeconds, locale.value)}{steps.length > 1 ? ` (${steps.length} ×)` : ''}</span>
                </span>
                <span class="mark">{position || ''}</span>
              </button>
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  {:else}
    <h1 class="large-title">Beckenboden Relax</h1>

    <section>
      <h2 class="question" id="question-wish">1. {t[locale.value].questionWish}</h2>
      <ul aria-labelledby="question-wish">
        {#each wishes as value}
          <li class="plain">
            <button class="row" class:selected={wish === value} type="button" aria-pressed={wish === value} onclick={() => (wish = value)}>
              <span class="text"><span class="name">{t[locale.value][wishLabels[value]]}</span></span>
              <span class="mark">
                {#if wish === value}
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                {/if}
              </span>
            </button>
          </li>
        {/each}
      </ul>
    </section>

    <section>
      <h2 class="question" id="question-time">2. {t[locale.value].questionTime}</h2>
      <div class="segmented" role="group" aria-labelledby="question-time">
        {#each availableMinutes as value}
          <button type="button" aria-pressed={minutes === value} onclick={() => (minutes = value)}>{value} {t[locale.value].minutes}</button>
        {/each}
      </div>
    </section>

    {#if suggestion.length > 0}
      <section>
        <h2 id="your-plan">{t[locale.value].yourPlan}</h2>
        <ol aria-labelledby="your-plan">
          {#each suggestion as step, i}
            <li class="step">
              <span class="number">{i + 1}</span>
              <span class="step-name">{exerciseName(exercises[step.index].title[locale.value])}</span>
              <span class="duration">{formatDuration(step.seconds, locale.value)}</span>
            </li>
          {/each}
          <li class="plain">
            <button class="row action" type="button" onclick={() => openManual(suggestion)}>
              <span class="text">{t[locale.value].adjustPlan}</span>
              {@render chevron()}
            </button>
          </li>
        </ol>
        <p class="note">{t[locale.value].suggestionNote}</p>
      </section>
    {/if}

    <section>
      <h2 class="question" id="or">{t[locale.value].or}</h2>
      <ul aria-labelledby="or">
        <li class="plain">
          <button class="row" type="button" onclick={() => openManual()}>
            <span class="text"><span class="name">{t[locale.value].chooseYourself}</span></span>
            {@render chevron()}
          </button>
        </li>
      </ul>
    </section>
  {/if}
</main>

<div class="dock glass">
  <p class="summary">
    {#if plan.length > 0}
      <span>{plan.length} {plan.length === 1 ? t[locale.value].exercise : t[locale.value].exercises} {t[locale.value].selected}</span>
      <strong>{t[locale.value].total} {totalLabel}</strong>
    {:else}
      <span>{manual ? t[locale.value].chooseExercise : t[locale.value].answerBoth}</span>
    {/if}
  </p>
  <button class="btn prominent" type="button" disabled={plan.length === 0} onclick={handleStart}>{t[locale.value].startSession}</button>
</div>

<NoticeDialog bind:this={noticeDialog} />

<style>
  /* Blendet Inhalte aus, die unter die Statusleiste scrollen. */
  .edge { position: fixed; z-index: 1; inset: 0 0 auto; height: calc(var(--safe-top) + 8px); background: linear-gradient(var(--bg) 60%, transparent); pointer-events: none; }
  .edge.bottom { inset: auto 0 0; height: calc(var(--safe-bottom) + 90px); background: linear-gradient(transparent, var(--bg) 60%); }
  main { display: flex; flex-direction: column; max-width: var(--content-width); margin: 0 auto; padding: calc(var(--safe-top) + 8px) var(--margin) calc(var(--safe-bottom) + 170px); }
  nav { display: flex; justify-content: flex-end; gap: 10px; }
  .back { margin-right: auto; }
  .large-title { margin-top: 4px; }
  .hint { margin-top: 6px; color: var(--label-2); line-height: 1.35; }
  section { margin-top: 26px; }
  h2 { margin: 0 16px 8px; color: var(--label-2); font-size: var(--text-subhead); font-weight: 600; }
  h2.question { margin-bottom: 10px; color: var(--label); font-size: var(--text-title-2); line-height: 1.25; }
  ul, ol { background: var(--bg-cell); border-radius: 24px; overflow: hidden; }
  li { position: relative; }
  li + li::before { content: ''; position: absolute; z-index: 1; top: 0; left: 68px; right: 16px; height: 1px; background: var(--separator); }
  li + li.plain::before, li + li.step::before { left: 16px; }
  .plain .row { min-height: 56px; padding-left: 16px; }
  .step { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 8px 16px; }
  .number { flex: none; width: 1.2em; color: var(--accent); font-family: var(--font-rounded); font-weight: 700; }
  .step-name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .action { color: var(--accent); }
  .chevron { flex: none; color: var(--label-2); }
  .segmented { display: flex; gap: 2px; padding: 3px; border-radius: 24px; background: var(--bg-cell); }
  .segmented button { flex: 1; min-width: 0; min-height: 44px; padding: 6px 4px; border: 0; border-radius: 21px; background: none; font-size: var(--text-subhead); font-weight: 500; cursor: pointer; }
  .segmented button[aria-pressed='true'] { background: var(--accent); color: var(--on-accent); font-weight: 600; }
  .note { margin: 8px 16px 0; color: var(--label-2); font-size: var(--text-footnote); line-height: 1.4; }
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
