<script lang="ts">
  import Arrow from './Arrow.svelte';
  import Glow from './Glow.svelte';
  import BodyTop from './BodyTop.svelte';

  /* Seite aus Sicht der liegenden Person. "right" spiegelt die Figur. */
  type Props = { side?: 'left' | 'right'; phase?: 'rest' | 'inhale' | 'press' | 'hold' };
  let { side = 'left', phase = 'rest' }: Props = $props();

  const ribs = [
    'M402 520C440 532 500 530 516 500', 'M403 552C440 566 512 566 526 528', 'M404 586C440 602 520 602 533 560',
    'M405 620C440 640 526 640 538 596', 'M405 650C440 680 526 690 541 636', 'M404 668C436 716 500 752 538 730 550 712 548 690 543 672'
  ];
</script>

<BodyTop crop={[225, 480, 530]} arm="ribs" mirrored={side === 'right'}>
  {#snippet overlay()}
    <g class="overlay {phase}">
      <g class="glow breath"><Glow x={478} y={735} rx={155} /></g>
      <g class="glow pressure"><Glow x={478} y={735} rx={155} color="var(--tension)" /></g>
      <g class="bones">
        {#each [undefined, 'matrix(-1 0 0 1 770 0)'] as half}
          <g transform={half}>
            {#each ribs as d}<path {d} />{/each}
          </g>
        {/each}
        <path class="sternum" d="M364 494H406L402 640Q398 690 385 702 372 690 368 640Z" />
      </g>
    </g>
  {/snippet}
  {#snippet front()}
    <g class="arrows {phase}">
      <g><Arrow x={372} y={792} angle={-40} color="var(--tension-deep)" /></g>
      <g><Arrow x={446} y={738} angle={60} color="var(--tension-deep)" /></g>
      <g><Arrow x={548} y={762} angle={165} flip color="var(--tension-deep)" /></g>
    </g>
  {/snippet}
</BodyTop>
<!-- Der Rahmen füllt sich während der 10 Sekunden Halten (siehe steps in RibCageTrigger). -->
<svg class="ring {phase}" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98" rx="9" pathLength="100" /></svg>

<style>
  .bones { fill: none; stroke: #e6effa; stroke-width: 13; opacity: 0.38; }
  .bones .sternum { fill: #e6effa; stroke: none; }
  .glow { transition: opacity 0.6s ease; }
  .glow { opacity: 0; }
  .inhale .breath { opacity: 0.65; transition-duration: 3s; }
  .press .pressure { opacity: 0.75; transition-duration: 2.5s; }
  .hold .pressure { opacity: 0.9; }
  .arrows { opacity: 0; transition: opacity 0.5s ease; }
  .arrows.press, .arrows.hold { opacity: 1; }
  .ring { position: absolute; inset: 0; width: 100%; height: 100%; }
  .ring rect { fill: none; stroke: var(--tension); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 100; opacity: 0; }
  .ring.hold rect { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset 10s linear; }
</style>
