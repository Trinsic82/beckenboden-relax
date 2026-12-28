<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import SquareBreath from '$lib/SquareBreath.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[4];
</script>

<ExerciseScreen index={4}>
  {#snippet animation(onComplete)}
    <SquareBreath
      inhale={exercise.inhale}
      hold={exercise.hold}
      exhale={exercise.exhale}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].prepare478}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
