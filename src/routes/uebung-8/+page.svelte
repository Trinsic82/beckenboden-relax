<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import MetronomeBounce from '$lib/MetronomeBounce.svelte';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';
</script>

<ExerciseScreen index={7}>
  {#snippet animation(onComplete, durationSeconds)}
    <MetronomeBounce
      tempoMs={480}
      {durationSeconds}
      preparationLabel={t[locale.value].preparePelvis}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
