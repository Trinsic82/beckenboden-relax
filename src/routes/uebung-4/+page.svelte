<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import TensionMeter from '$lib/TensionMeter.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[3];
</script>

<ExerciseScreen index={3}>
  {#snippet animation(onComplete)}
    <TensionMeter
      contract={exercise.inhale}
      hold={exercise.hold}
      exhale={exercise.exhale}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].prepareTense}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
