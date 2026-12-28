<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import BreathAnimation from '$lib/BreathAnimation.svelte';
  import { exercises } from '$lib/exercises';
  import { locale } from '$lib/locale.svelte';
  import { t } from '$lib/i18n';

  const exercise = exercises[0];
</script>

<ExerciseScreen index={0}>
  {#snippet animation(onComplete)}
    <BreathAnimation
      inhale={exercise.inhale}
      hold={exercise.hold}
      exhale={exercise.exhale}
      durationSeconds={exercise.durationSeconds}
      preparationLabel={t[locale.value].prepareBelly}
      {onComplete}
    />
  {/snippet}
</ExerciseScreen>
