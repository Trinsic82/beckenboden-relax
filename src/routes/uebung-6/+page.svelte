<script lang="ts">
  import ExerciseScreen from '$lib/ExerciseScreen.svelte';
  import RibCageTrigger from '$lib/RibCageTrigger.svelte';
</script>

<ExerciseScreen index={5}>
  {#snippet animation(onComplete)}
    <RibCageTrigger {onComplete} />
  {/snippet}
</ExerciseScreen>
