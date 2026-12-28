<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import MetronomeSideSway from '$lib/MetronomeSideSway.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[6];
</script>

<ExerciseScreen index={6}>
  {#snippet animation(onComplete)}
    <MetronomeSideSway
      tempoMs={560}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].prepareKnees}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
