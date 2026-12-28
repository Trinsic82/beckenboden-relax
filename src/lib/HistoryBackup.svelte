<script lang="ts">
  import { tick } from 'svelte';
  import { createBackup, dayKey, restoreBackup } from '$lib/history';
  import { t } from '$lib/i18n';
  import { locale } from '$lib/locale.svelte';

  let { hasData, onRestored }: { hasData: boolean; onRestored: () => void } = $props();

  let panel = $state<'backup' | 'restore' | undefined>();
  let text = $state('');
  let message = $state('');
  let textarea = $state<HTMLTextAreaElement>();
  let fileInput: HTMLInputElement;

  async function showPanel(mode: 'backup' | 'restore', content = '') {
    panel = mode;
    text = content;
    message = '';
    await tick();
    textarea?.focus();
  }

  async function backup() {
    panel = undefined;
    message = '';
    const content = createBackup();
    // .txt, weil Chrome keine .json-Dateien teilen kann.
    const file = new File([content], `beckenboden-verlauf-${dayKey(new Date())}.txt`, { type: 'text/plain' });

    // Das Teilen-Menü gibt es nur über HTTPS (oder localhost).
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch (err) {
        if (!(err instanceof DOMException && err.name === 'AbortError')) await showPanel('backup', content);
      }
      return;
    }

    // Als iOS-Home-Bildschirm-App öffnet ein Download eine Vorschau ohne Rückweg (WebKit-Bug 290847), deshalb als Text.
    if ((navigator as Navigator & { standalone?: boolean }).standalone) {
      await showPanel('backup', content);
      return;
    }

    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  async function copy() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      // Ohne HTTPS gibt es die Clipboard-API nicht.
      textarea?.focus();
      textarea?.setSelectionRange(0, text.length);
      copied = document.execCommand('copy');
    }
    message = t[locale.value][copied ? 'copied' : 'copyFailed'];
  }

  function restore(content: string) {
    const result = restoreBackup(content);
    if (result === 'invalid') message = t[locale.value].backupInvalid;
    else if (result === 'failed') message = t[locale.value].restoreFailed;
    else {
      panel = undefined;
      message = result === 0 ? t[locale.value].nothingToRestore : `${t[locale.value].restoredDays}: ${result}`;
      onRestored();
    }
  }

  async function restoreFile() {
    const file = fileInput.files?.[0];
    if (!file) return;
    panel = undefined;
    try {
      restore(await file.text());
    } catch {
      message = t[locale.value].backupInvalid;
    }
    // Damit dieselbe Datei erneut gewählt werden kann.
    fileInput.value = '';
  }
</script>

<section>
  <h2>{t[locale.value].backupTitle}</h2>
  <div class="list">
    <button class="row" type="button" disabled={!hasData} onclick={backup}>{t[locale.value].backupHistory}</button>
    <button class="row" type="button" onclick={() => fileInput.click()}>{t[locale.value].restoreFromFile}</button>
    <button class="row" type="button" onclick={() => showPanel('restore')}>{t[locale.value].restoreFromText}</button>
  </div>
  <input bind:this={fileInput} type="file" accept=".txt,text/plain" hidden onchange={restoreFile} />

  {#if panel}
    <div class="panel">
      <label for="backup-text">{t[locale.value][panel === 'backup' ? 'backupTextHint' : 'restoreTextHint']}</label>
      <textarea id="backup-text" bind:this={textarea} bind:value={text} readonly={panel === 'backup'} rows="5" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
      {#if panel === 'backup'}
        <button class="btn prominent" type="button" onclick={copy}>{t[locale.value].copy}</button>
      {:else}
        <button class="btn prominent" type="button" disabled={!text.trim()} onclick={() => restore(text)}>{t[locale.value].restore}</button>
      {/if}
      <button class="btn" type="button" onclick={() => { panel = undefined; message = ''; }}>{t[locale.value].close}</button>
    </div>
  {/if}
  <p class="message" role="status">{message}</p>
  <p>{t[locale.value].restoreNote}</p>
</section>

<style>
  section { margin-top: 26px; }
  h2 { margin: 0 16px 8px; color: var(--label-2); font-size: var(--text-subhead); font-weight: 600; }
  .list { background: var(--bg-cell); border-radius: 24px; overflow: hidden; }
  .row { position: relative; display: block; width: 100%; min-height: 54px; padding: 12px 16px; border: 0; background: none; color: var(--accent); text-align: left; cursor: pointer; }
  .row:active { background: var(--fill); }
  .row:disabled { background: none; color: var(--label-2); cursor: default; }
  .row:focus-visible { outline-offset: -3px; border-radius: 24px; }
  .row + .row::before { content: ''; position: absolute; top: 0; left: 16px; right: 16px; height: 1px; background: var(--separator); }
  .panel { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; padding: 16px; border-radius: 24px; background: var(--bg-cell); }
  label { font-size: var(--text-subhead); line-height: 1.35; }
  textarea { width: 100%; padding: 12px; border: 1px solid var(--separator); border-radius: 12px; background: var(--bg); color: var(--label); font: inherit; resize: vertical; }
  p { margin: 8px 16px 0; color: var(--label-2); font-size: var(--text-footnote); line-height: 1.4; }
  .message { color: var(--label); font-size: var(--text-subhead); }
  .message:empty { margin: 0; }
</style>
