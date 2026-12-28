<script lang="ts">
	import '../app.css';
	import { beforeNavigate } from '$app/navigation';
	import favicon from '$lib/assets/favicon.svg';
	import { stopAllAudio } from '$lib/audio';
	import { locale } from '$lib/locale.svelte';

	let { children } = $props();

	// Damit Bildschirmleser die richtige Aussprache verwenden.
	$effect(() => {
		document.documentElement.lang = locale.value;
	});

	beforeNavigate(({ from, to }) => {
		if (!from || !to) return;
		if (from.url.pathname !== to.url.pathname) {
			stopAllAudio();
		}
	});
</script>

<svelte:head>
	<title>Beckenboden Relax</title>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
