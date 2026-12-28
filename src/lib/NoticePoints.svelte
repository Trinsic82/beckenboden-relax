<script lang="ts">
  import { legal } from '$lib/legal';
  import { locale } from '$lib/locale.svelte';
</script>

<p>{legal[locale.value].notice.intro}</p>
<ul>
  {#each legal[locale.value].notice.points as point}
    <li><strong>{point.title}</strong>{point.text}</li>
  {/each}
</ul>

<style>
  p, li { line-height: 1.4; }
  ul { display: flex; flex-direction: column; gap: 14px; margin-top: 14px; }
  li { color: var(--label-2); font-size: var(--text-subhead); }
  strong { display: block; margin-bottom: 2px; color: var(--label); font-size: 1rem; font-weight: 600; }
</style>
