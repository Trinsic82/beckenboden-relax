<script lang="ts">
  import { changeLocale, changeSkipIntros, locale, skipIntros, type Locale } from '$lib/locale.svelte';
  import { changeOpenWithAuto, openWithAuto } from '$lib/homeMode.svelte';
  import { t } from '$lib/i18n';
  import { hasImprint } from '$lib/legal';
  import NoticeDialog from '$lib/NoticeDialog.svelte';

  let noticeDialog: NoticeDialog;

  const languages: { value: Locale; label: string }[] = [
    { value: 'de', label: 'german' },
    { value: 'en', label: 'english' }
  ];
</script>

<main>
  <a class="icon-button glass" href="/" aria-label={t[locale.value].back}>
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
  </a>
  <h1 class="large-title">{t[locale.value].settings}</h1>

  <section>
    <h2 id="language">{t[locale.value].language}</h2>
    <div class="list" role="group" aria-labelledby="language">
      {#each languages as language}
        <button class="row" type="button" lang={language.value} aria-pressed={locale.value === language.value} onclick={() => changeLocale(language.value)}>
          <span>{t[locale.value][language.label]}</span>
          {#if locale.value === language.value}
            <svg class="check" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7" /></svg>
          {/if}
        </button>
      {/each}
    </div>
  </section>

  <section>
    <div class="list">
      <button class="row" type="button" role="switch" aria-checked={openWithAuto.value} aria-describedby="auto-note" onclick={() => changeOpenWithAuto(!openWithAuto.value)}>
        <span>{t[locale.value].openWithAuto}</span>
        <span class="switch" class:on={openWithAuto.value}></span>
      </button>
    </div>
    <p id="auto-note">{t[locale.value].openWithAutoDescription}</p>
  </section>

  <section>
    <div class="list">
      <button class="row" type="button" role="switch" aria-checked={skipIntros.value} aria-describedby="skip-note" onclick={() => changeSkipIntros(!skipIntros.value)}>
        <span>{t[locale.value].skipIntros}</span>
        <span class="switch" class:on={skipIntros.value}></span>
      </button>
    </div>
    <p id="skip-note">{t[locale.value].skipIntrosDescription}</p>
  </section>

  <section>
    <h2>{t[locale.value].notesAndLegal}</h2>
    <div class="list">
      <button class="row" type="button" aria-haspopup="dialog" onclick={() => noticeDialog.open()}>
        <span>{t[locale.value].showNotice}</span>
        <svg class="chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </button>
      <a class="row" href="/rechtliches">
        <span>{t[locale.value][hasImprint ? 'legalLinkImprint' : 'legalLink']}</span>
        <svg class="chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </a>
    </div>
  </section>
</main>

<NoticeDialog bind:this={noticeDialog} />

<style>
  main { display: flex; flex-direction: column; max-width: var(--content-width); margin: 0 auto; padding: calc(var(--safe-top) + 8px) var(--margin) calc(var(--safe-bottom) + 24px); }
  .icon-button { align-self: flex-start; }
  .large-title { margin-top: 12px; }
  section { margin-top: 26px; }
  h2 { margin: 0 16px 8px; color: var(--label-2); font-size: var(--text-subhead); font-weight: 600; }
  .list { background: var(--bg-cell); border-radius: 24px; overflow: hidden; }
  .row { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; min-height: 54px; padding: 12px 16px; border: 0; background: none; color: inherit; text-align: left; text-decoration: none; cursor: pointer; }
  .row:active { background: var(--fill); }
  .row:focus-visible { outline-offset: -3px; border-radius: 24px; }
  .row + .row::before { content: ''; position: absolute; top: 0; left: 16px; right: 16px; height: 1px; background: var(--separator); }
  .check { flex: none; color: var(--accent); }
  .chevron { flex: none; color: var(--label-2); }
  .switch { flex: none; position: relative; width: 60px; height: 30px; border-radius: 15px; background: #5b6985; transition: background-color 0.25s ease-out; }
  .switch::after { content: ''; position: absolute; top: 2px; left: 2px; width: 36px; height: 26px; border-radius: 13px; background: #fff; transition: transform 0.25s cubic-bezier(0.32, 0.72, 0, 1); }
  .switch.on { background: #2f9d83; }
  .switch.on::after { transform: translateX(20px); }
  p { margin: 8px 16px 0; color: var(--label-2); font-size: var(--text-footnote); line-height: 1.4; }
  @media (prefers-reduced-motion: reduce) { .switch, .switch::after { transition: none; } }
</style>
