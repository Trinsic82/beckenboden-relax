<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import SinkingDrop from '$lib/SinkingDrop.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[1];
</script>

<ExerciseScreen index={1}>
  {#snippet animation(onComplete)}
    <SinkingDrop
      contract={exercise.inhale}
      hold={exercise.hold}
      exhale={exercise.exhale}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].prepareWave}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
