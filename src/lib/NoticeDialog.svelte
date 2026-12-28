<script lang="ts">
  import { legal } from '$lib/legal';
  import { changeNoticeHidden, noticeHidden } from '$lib/notice.svelte';
  import NoticePoints from '$lib/NoticePoints.svelte';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  let dialog: HTMLDialogElement;
  let title: HTMLHeadingElement;
  let hide = $state(false);

  export function open() {
    hide = noticeHidden.value;
    dialog.showModal();
    // Sonst springt der Fokus auf das erste Bedienelement am Ende des Textes.
    title.focus();
  }
</script>

<dialog bind:this={dialog} aria-labelledby="notice-title" onclose={() => changeNoticeHidden(hide)}>
  <div class="scroll">
    <h2 id="notice-title" bind:this={title} tabindex="-1">{legal[locale.value].notice.title}</h2>
    <NoticePoints />
  </div>
  <div class="actions">
    <label><input type="checkbox" bind:checked={hide} />{t[locale.value].hideNotice}</label>
    <button class="btn prominent" type="button" onclick={() => dialog.close()}>{t[locale.value].understood}</button>
  </div>
</dialog>

<style>
  dialog { width: min(calc(100% - 24px), 480px); max-height: calc(100vh - var(--safe-top) - var(--safe-bottom) - 24px); max-height: calc(100dvh - var(--safe-top) - var(--safe-bottom) - 24px); padding: 0; border: 0; border-radius: 34px; background: var(--bg-cell); color: var(--label); overflow: hidden; }
  dialog[open] { display: flex; flex-direction: column; }
  dialog::backdrop { background: rgba(4, 8, 18, 0.7); }
  :global(html:has(dialog[open])) { overflow: hidden; }
  .scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 26px 22px 16px; }
  h2 { margin-bottom: 8px; font-size: var(--text-title-1); line-height: 1.2; font-weight: 700; outline: none; }
  .actions { flex: none; padding: 6px 16px 16px; border-top: 1px solid var(--separator); }
  label { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 6px; cursor: pointer; }
  input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--accent); }

  /* Wenig Höhe (Querformat): alles gemeinsam scrollen, sonst bleibt kaum Platz für den Text. */
  @media (max-height: 500px) {
    dialog[open] { display: block; overflow-y: auto; }
    .scroll { overflow: visible; }
  }
</style>
