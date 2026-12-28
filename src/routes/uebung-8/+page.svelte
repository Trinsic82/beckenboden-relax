<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import MetronomeBounce from '$lib/MetronomeBounce.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[7];
</script>

<ExerciseScreen index={7}>
  {#snippet animation(onComplete)}
    <MetronomeBounce
      tempoMs={480}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].preparePelvis}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
