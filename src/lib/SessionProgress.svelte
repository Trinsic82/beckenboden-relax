<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { getSelectedExerciseIndices, getSessionStart, getTotalSessionSeconds } from '$lib/session';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { index }: { index: number } = $props();

  let elapsed = $state(0);
  let total = $state(0);
  let plan = $state<number[]>([]);
  let interval: ReturnType<typeof setInterval>;

  onMount(() => {
    const start = getSessionStart();
    total = getTotalSessionSeconds();
    plan = getSelectedExerciseIndices();
    function tick() {
      elapsed = Math.floor((Date.now() - start) / 1000);
    }
    tick();
    interval = setInterval(tick, 1000);
  });

  onDestroy(() => clearInterval(interval));

  const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
  const remaining = $derived(Math.max(total - elapsed, 0));
  const position = $derived(plan.indexOf(index));
</script>

<div class="session">
  {#if position >= 0}
    <div class="segments" aria-hidden="true">
      {#each plan as _, i}
        <span class:done={i < position} class:current={i === position}></span>
      {/each}
    </div>
  {/if}
  <div class="times">
    <span>{t[locale.value].trained} {clock(elapsed)}</span>
    {#if position >= 0}
      <strong>{t[locale.value].exerciseLabel} {position + 1} {t[locale.value].of} {plan.length}</strong>
    {/if}
    <span>{t[locale.value].remaining} {clock(remaining)}</span>
  </div>
</div>

<style>
  .session { width: 100%; }
  .segments { display: flex; gap: 5px; margin-bottom: 10px; }
  .segments span { flex: 1; height: 5px; border-radius: 3px; background: var(--fill); }
  .segments .done { background: var(--accent); }
  .segments .current { background: var(--label); }
  .times { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; color: var(--label-2); font-size: var(--text-footnote); font-variant-numeric: tabular-nums; }
  strong { color: var(--label); font-weight: 600; }
</style>
