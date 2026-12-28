<script lang="ts">
  /* Eigene Zeichnungen auf 24er-Raster, eine Bildsprache mit 1,8er-Strich. */
  let { id }: { id: string } = $props();
</script>

<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  {#if id === 'zwerchfellatmung'}
    <circle cx="12" cy="12" r="3.2" fill="currentColor" /><circle cx="12" cy="12" r="6.2" /><circle cx="12" cy="12" r="9.3" opacity=".5" />
  {:else if id === 'wellen-loslassen'}
    <path d="M2.5 8.5c3.2-4 6.3-4 9.5 0s6.3 4 9.5 0" /><path d="M2.5 15.5c3.2-4 6.3-4 9.5 0s6.3 4 9.5 0" opacity=".5" />
  {:else if id === 'reverse-kegel'}
    <circle cx="12" cy="12" r="2.4" fill="currentColor" /><path d="M6.5 7.5 2.5 12l4 4.5M17.5 7.5l4 4.5-4 4.5" />
  {:else if id === 'anspannen-loslassen'}
    <rect x="7.5" y="2.5" width="9" height="19" rx="4.5" /><path d="M10.8 13.5h2.4v4.2a1.2 1.2 0 0 1-2.4 0z" fill="currentColor" />
  {:else if id === '4-7-8-atmung'}
    <rect x="8.5" y="8.5" width="7" height="7" rx="2" fill="currentColor" /><rect x="3" y="3" width="18" height="18" rx="5.5" />
  {:else if id === 'zwerchfell-triggern'}
    <path d="M12 3v7M12 5.5C7.5 5.5 4.5 8.5 4 13M12 5.500c4.5 0 7.5 3 8 7.500M12 10c-3.2 0-5.5 2.5-6 7.500M12 10c3.2 0 5.5 2.5 6 7.5" /><circle cx="12" cy="18.5" r="2" fill="currentColor" />
  {:else if id === 'knie-wackeln'}
    <path d="M3.5 9.500C8 4.5 16 4.5 20.5 9.500M3.5 5v4.500H8M20.5 5v4.500H16" /><circle cx="12" cy="16.5" r="3" fill="currentColor" />
  {:else}
    <path d="M12 14V3.500M8 7.500l4-4 4 4M3 17.500c5.5 4 12.5 4 18 0" />
  {/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; }
</style>
