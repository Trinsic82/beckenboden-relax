<script lang="ts">
  import type { Snippet } from 'svelte';

  let { label, time, children }: { label: string; time: string; children: Snippet } = $props();
</script>

<div class="wrapper">
  <div class="stage">{@render children()}</div>
  <div class="readout">
    <p class="label">{label}</p>
    <p class="time">{time}</p>
  </div>
</div>

<style>
  .wrapper { flex: 1; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: clamp(16px, 4dvh, 36px); padding: 16px 0; }
  /* Quadratische Bühne, macht bei großer Schrift Platz: Animationen rechnen in % oder cqw und passen so auf jedes Display. */
  .stage { position: relative; flex: none; width: clamp(150px, 100dvh - 24rem, min(72vw, 38dvh, 340px)); aspect-ratio: 1; container-type: inline-size; }
  /* Feste Höhe für zwei Zeilen, damit die Animation beim Textwechsel nicht springt. */
  .readout { width: 100%; text-align: center; }
  .label { display: grid; place-items: center; min-height: 2.4em; font-family: var(--font-rounded); font-size: var(--text-title-1); line-height: 1.2; font-weight: 600; text-wrap: balance; }
  .time { margin-top: 6px; color: var(--label-2); font-family: var(--font-rounded); font-size: var(--text-title-2); font-variant-numeric: tabular-nums; }

  @media (orientation: landscape) and (max-height: 500px) {
    .wrapper { flex-direction: row; justify-content: center; gap: 40px; }
    .stage { width: min(40dvh, 40vw); }
    .readout { width: 50%; }
  }
</style>
