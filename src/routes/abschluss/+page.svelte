<script lang="ts">
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';
</script>

<main>
  <div class="content">
    <div class="emblem" aria-hidden="true">
      <span class="ring r3"></span><span class="ring r2"></span><span class="ring"></span>
      <span class="orb">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5.5 12.5 4.3 4.3 8.7-9.3" /></svg>
      </span>
    </div>
    <h1>{t[locale.value].sessionCompleted}</h1>
    <p>{t[locale.value].completedDescription}</p>
  </div>
  <a href="/" class="btn prominent">{t[locale.value].backToOverview}</a>
</main>

<style>
  main { min-height: 100vh; min-height: 100dvh; max-width: var(--content-width); margin: 0 auto; display: flex; flex-direction: column; padding: calc(var(--safe-top) + 16px) var(--margin) calc(var(--safe-bottom) + 16px); }
  .content { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding-bottom: 28px; text-align: center; }
  .emblem { width: min(66vw, 38dvh, 300px); aspect-ratio: 1; display: grid; place-items: center; }
  .emblem > span { grid-area: 1 / 1; border-radius: 50%; }
  .orb { width: 46%; height: 46%; display: grid; place-items: center; background: var(--orb); color: var(--on-accent); }
  .orb svg { width: 56%; height: 56%; }
  .ring { width: 62%; height: 62%; border: 1.5px solid var(--accent); opacity: 0.6; }
  .r2 { width: 79%; height: 79%; opacity: 0.35; }
  .r3 { width: 96%; height: 96%; opacity: 0.18; }
  h1 { margin-top: 28px; font-size: var(--text-title-1); line-height: 1.2; font-weight: 700; }
  p { margin-top: 10px; max-width: 24rem; color: var(--label-2); line-height: 1.4; text-wrap: pretty; }
</style>
