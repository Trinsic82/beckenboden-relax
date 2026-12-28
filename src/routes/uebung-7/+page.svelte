<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import MetronomeSideSway from '$lib/MetronomeSideSway.svelte';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';
</script>

<ExerciseScreen index={6}>
  {#snippet animation(onComplete, durationSeconds)}
    <MetronomeSideSway
      tempoMs={560}
      {durationSeconds}
      preparationLabel={t[locale.value].prepareKnees}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
