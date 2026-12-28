<script lang="ts">
  import { onMount } from 'svelte';
  import { getSessionPlan, sumSeconds } from '$lib/session';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let { position, seconds }: { position: number; seconds: number } = $props();

  const plan = getSessionPlan();
  // Gezählt wird nur reine Übungszeit wie bei "Gesamt" auf der Startseite, also ohne Intros und Ansagen.
  // Start bei -1, weil jede Übung nach einer Sekunde Vorbereitung beginnt.
  let elapsed = $state(-1);

  onMount(() => {
    const interval = setInterval(() => (elapsed += 1), 1000);
    return () => clearInterval(interval);
  });

  const clock = (value: number) => `${Math.floor(value / 60)}:${(value % 60).toString().padStart(2, '0')}`;
  const current = $derived(Math.min(Math.max(elapsed, 0), seconds));
  const trained = $derived(sumSeconds(plan.slice(0, Math.max(position, 0))) + current);
  const remaining = $derived(seconds - current + (position < 0 ? 0 : sumSeconds(plan.slice(position + 1))));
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
    <span>{t[locale.value].trained} {clock(trained)}</span>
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
