<script lang="ts">
  import Arrow from './Arrow.svelte';
  import BodyTop from './BodyTop.svelte';
  import PelvisBones from './PelvisBones.svelte';

  /* "left" und "right" aus Sicht der liegenden Person: links ist im Bild rechts. */
  let { position = 'auto' }: { position?: 'left' | 'right' | 'auto' } = $props();
  const mirror = 'scale(-1 1)';
</script>

<BodyTop crop={[135, 965, 500]}>
  {#snippet legs()}
    <g class={position}>
      <!-- Füße bleiben stehen, Ober- und Unterschenkel scheren, das Knie wandert mit. -->
      <g transform="translate(385 1385)">
        {#each [undefined, mirror] as side}
          <path class="foot" transform={side} d="M18 -10C14 20 10 40 14 56 22 68 52 68 62 52 68 30 60 10 58 -10Z" />
          <path class="toes" transform={side} d="M25 62V52M35 64V54M45 62V52M54 58V50" />
        {/each}
        <g class="shins">
          {#each [undefined, mirror] as side}<path class="shin" transform={side} d="M4 -130 14 6Q38 14 62 6L92 -130Z" />{/each}
        </g>
      </g>
      <g transform="translate(385 1094)">
        <g class="thighs">
          {#each [undefined, mirror] as side}<path class="thigh" transform={side} d="M0 25 2 169C10 191 84 191 94 167 118 111 176 81 188 0" />{/each}
        </g>
      </g>
      <g transform="translate(385 1258)">
        <g class="knees">
          <ellipse cx="48" rx="38" ry="30" /><ellipse cx="-48" rx="38" ry="30" />
        </g>
      </g>
    </g>
  {/snippet}
  {#snippet overlay()}<PelvisBones opacity={0.28} />{/snippet}
  {#snippet front()}
    <g class="arrows {position}">
      <g class="to-left"><Arrow x={612} y={1290} angle={20} size={1.5} /></g>
      <g class="to-right"><g transform="matrix(-1 0 0 1 770 0)"><Arrow x={612} y={1290} angle={20} size={1.5} /></g></g>
    </g>
  {/snippet}
</BodyTop>

<style>
  .foot { fill: #f7b997; stroke: #0b1730; stroke-width: 2.5; }
  .toes { fill: none; stroke: #0b1730; stroke-width: 2; }
  .shin, .thigh { fill: #253349; stroke: #0b1730; stroke-width: 2.5; }
  .shin { fill: #1f2c40; }
  .knees { fill: #3b5074; }
  /* Mit px-Ursprung 0 0 im verschobenen System: Drehpunkt sind Hüfte bzw. Füße. */
  .shins, .thighs, .knees { transform-origin: 0 0; transition: transform 0.4s ease-in-out; }
  .left .thighs { transform: skewX(23deg); }
  .left .knees { transform: translateX(73px); }
  .left .shins { transform: skewX(-30deg); }
  .right .thighs { transform: skewX(-23deg); }
  .right .knees { transform: translateX(-73px); }
  .right .shins { transform: skewX(30deg); }
  .arrows g { transition: opacity 0.2s ease; }
  .left .to-right, .right .to-left { opacity: 0; }

  .auto .shins, .auto .thighs, .auto .knees { animation: 1.12s ease-in-out infinite alternate; }
  .auto .thighs { animation-name: thighs; }
  .auto .knees { animation-name: knees; }
  .auto .shins { animation-name: shins; }
  @keyframes thighs { from { transform: skewX(23deg); } to { transform: skewX(-23deg); } }
  @keyframes knees { from { transform: translateX(73px); } to { transform: translateX(-73px); } }
  @keyframes shins { from { transform: skewX(-30deg); } to { transform: skewX(30deg); } }

  @media (prefers-reduced-motion: reduce) {
    .shins, .thighs, .knees, .arrows g { transition: none; }
    .auto .shins, .auto .thighs, .auto .knees { animation: none; }
  }
</style>
