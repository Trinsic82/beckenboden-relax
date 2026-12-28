<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import WaveBreath from '$lib/WaveBreath.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[2];
</script>

<ExerciseScreen index={2}>
  {#snippet animation(onComplete)}
    <WaveBreath
      inhale={exercise.inhale}
      hold={exercise.hold}
      exhale={exercise.exhale}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].prepareReverse}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
