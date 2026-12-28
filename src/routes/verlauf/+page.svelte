<script lang="ts">
  import { onMount } from 'svelte';
  import { dayKey, getTrainedDays, type History } from '$lib/history';
  import HistoryBackup from '$lib/HistoryBackup.svelte';
  import { formatDuration, t } from '$lib/i18n';
  import { locale } from '$lib/locale.svelte';

  const today = new Date();
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  let days = $state<History>({});
  let month = $state.raw(currentMonth);

  const loadDays = () => {
    days = getTrainedDays();
  };
  onMount(loadDays);

  const monthPrefix = (date: Date) => dayKey(date).slice(0, 7);
  const addMonths = (date: Date, count: number) => new Date(date.getFullYear(), date.getMonth() + count, 1);
  const dateInMonth = (day: number) => new Date(month.getFullYear(), month.getMonth(), day);

  const monthLabel = $derived(month.toLocaleDateString(locale.value, { month: 'long', year: 'numeric' }));
  // Der 1. Januar 2024 war ein Montag.
  const weekdays = $derived(
    Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale.value, { weekday: 'short' }))
  );
  const leadingBlanks = $derived((month.getDay() + 6) % 7);
  const daysInMonth = $derived(new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate());

  const entries = $derived(
    Array.from({ length: daysInMonth }, (_, i) => dateInMonth(daysInMonth - i))
      .map((date) => ({ date, key: dayKey(date), seconds: Math.floor((days[dayKey(date)] ?? 0) / 1000) }))
      .filter((entry) => entry.seconds > 0)
  );
  const totalSeconds = $derived(entries.reduce((sum, entry) => sum + entry.seconds, 0));

  const firstMonth = $derived(Object.keys(days).sort()[0]?.slice(0, 7) ?? monthPrefix(currentMonth));
  const hasPrevious = $derived(monthPrefix(month) > firstMonth);
  const hasNext = $derived(monthPrefix(month) < monthPrefix(currentMonth));
</script>

<main>
  <a class="icon-button glass" href="/" aria-label={t[locale.value].back}>
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
  </a>
  <h1 class="large-title">{t[locale.value].history}</h1>

  <section class="card">
    <div class="month">
      <h2 aria-live="polite">{monthLabel}</h2>
      <button class="step" type="button" disabled={!hasPrevious} aria-label={t[locale.value].previousMonth} onclick={() => (month = addMonths(month, -1))}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
      </button>
      <button class="step" type="button" disabled={!hasNext} aria-label={t[locale.value].nextMonth} onclick={() => (month = addMonths(month, 1))}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5 7 7-7 7" /></svg>
      </button>
    </div>
    <!-- Für Bildschirmleser steht derselbe Inhalt in der Liste darunter. -->
    <div class="grid" aria-hidden="true">
      {#each weekdays as weekday}
        <span class="weekday">{weekday}</span>
      {/each}
      {#each { length: daysInMonth } as _, i}
        {@const key = dayKey(dateInMonth(i + 1))}
        <span class="day" class:trained={days[key]} class:today={key === dayKey(today)} style={i === 0 ? `grid-column-start: ${leadingBlanks + 1}` : undefined}>{i + 1}</span>
      {/each}
    </div>
  </section>

  {#if entries.length > 0}
    <section>
      <p class="summary">
        <span>{entries.length} {entries.length === 1 ? t[locale.value].trainingDay : t[locale.value].trainingDays}</span>
        <strong>{t[locale.value].total} {formatDuration(totalSeconds, locale.value)}</strong>
      </p>
      <ul class="card">
        {#each entries as entry (entry.key)}
          <li>
            <span>{entry.date.toLocaleDateString(locale.value, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <span class="duration">{formatDuration(entry.seconds, locale.value)}</span>
          </li>
        {/each}
      </ul>
    </section>
  {:else}
    <p class="empty">{t[locale.value].noTrainingDays}</p>
  {/if}
  <p class="note">{t[locale.value].historyNote}</p>
  <HistoryBackup hasData={Object.keys(days).length > 0} onRestored={loadDays} />
</main>

<style>
  main { display: flex; flex-direction: column; max-width: var(--content-width); margin: 0 auto; padding: calc(var(--safe-top) + 8px) var(--margin) calc(var(--safe-bottom) + 24px); }
  .icon-button { align-self: flex-start; }
  .large-title { margin-top: 12px; }
  section { margin-top: 26px; }
  .card { background: var(--bg-cell); border-radius: 24px; overflow: hidden; }

  .month { display: flex; align-items: center; padding: 8px 8px 0 16px; }
  h2 { flex: 1; font-size: 1rem; font-weight: 600; }
  .step { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: none; color: var(--accent); cursor: pointer; }
  .step:active { background: var(--fill); }
  .step:disabled { background: none; color: var(--label-2); opacity: 0.4; cursor: default; }

  .grid { display: grid; grid-template-columns: repeat(7, 1fr); justify-items: center; gap: 4px 0; padding: 6px 10px 16px; font-variant-numeric: tabular-nums; }
  .weekday { padding: 4px 0; color: var(--label-2); font-size: min(var(--text-footnote), 3.6vw); font-weight: 600; }
  .day { display: grid; place-items: center; width: min(100%, 42px); aspect-ratio: 1; border: 2px solid transparent; border-radius: 50%; font-size: min(1rem, 5vw); }
  .day.today { border-color: var(--accent); }
  .day.trained { background: var(--accent); color: var(--on-accent); font-weight: 700; }
  .day.today.trained { box-shadow: 0 0 0 2px var(--bg-cell), 0 0 0 4px var(--accent); border: 0; }

  .summary { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; margin: 0 16px 8px; font-size: var(--text-subhead); font-variant-numeric: tabular-nums; }
  strong { font-weight: 600; }
  li { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 16px; min-height: 54px; padding: 12px 16px; }
  li + li::before { content: ''; position: absolute; top: 0; left: 16px; right: 16px; height: 1px; background: var(--separator); }
  .duration { color: var(--label-2); font-variant-numeric: tabular-nums; }
  .empty { margin: 26px 16px 0; color: var(--label-2); line-height: 1.35; }
  .note { margin: 12px 16px 0; color: var(--label-2); font-size: var(--text-footnote); line-height: 1.4; }
</style>
