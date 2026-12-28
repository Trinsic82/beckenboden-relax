<script lang="ts">
  import { hasImprint, legal, licensedSoftware, mitLicense, provider } from '$lib/legal';
  import NoticePoints from '$lib/NoticePoints.svelte';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const texts = $derived(legal[locale.value]);
</script>

<main>
  <a class="icon-button glass" href="/einstellungen" aria-label={t[locale.value].back}>
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
  </a>
  <h1 class="large-title">{t[locale.value].legal}</h1>

  {#if hasImprint}
    <section>
      <h2>{texts.imprint}</h2>
      <div class="card">
        <p>{provider.name}{#each provider.address as line}<br />{line}{/each}</p>
        {#if provider.email}<p><a href="mailto:{provider.email}">{provider.email}</a></p>{/if}
        {#if provider.phone}<p><a href="tel:{provider.phone.replace(/[^+\d]/g, '')}">{provider.phone}</a></p>{/if}
      </div>
    </section>
  {/if}

  <section>
    <h2>{texts.notice.title}</h2>
    <div class="card"><NoticePoints /></div>
  </section>

  {#each [texts.liability, texts.privacy] as section}
    <section>
      <h2>{section.title}</h2>
      <div class="card">
        {#each section.paragraphs as paragraph}<p>{paragraph}</p>{/each}
      </div>
    </section>
  {/each}

  <section>
    <h2>{texts.licenses.title}</h2>
    <div class="card small">
      {#each texts.licenses.paragraphs as paragraph}<p>{paragraph}</p>{/each}
      <ul>{#each licensedSoftware as software}<li>{software}</li>{/each}</ul>
      <div class="license" lang="en">{#each mitLicense as paragraph}<p>{paragraph}</p>{/each}</div>
    </div>
  </section>
</main>

<style>
  main { display: flex; flex-direction: column; max-width: var(--content-width); margin: 0 auto; padding: calc(var(--safe-top) + 8px) var(--margin) calc(var(--safe-bottom) + 24px); }
  .icon-button { align-self: flex-start; }
  .large-title { margin-top: 12px; }
  section { margin-top: 26px; }
  h2 { margin: 0 16px 8px; color: var(--label-2); font-size: var(--text-subhead); font-weight: 600; }
  .card { padding: 16px; border-radius: 24px; background: var(--bg-cell); line-height: 1.4; overflow-wrap: anywhere; }
  .card > p + p, .license p + p { margin-top: 12px; }
  .small { font-size: var(--text-subhead); }
  ul { margin: 8px 0 14px; }
  .license { color: var(--label-2); font-size: var(--text-footnote); }
  a:not(.icon-button) { color: var(--accent); }
</style>
