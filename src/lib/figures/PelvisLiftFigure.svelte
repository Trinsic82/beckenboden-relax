<script lang="ts">
  import Arrow from './Arrow.svelte';
  import Glow from './Glow.svelte';

  /*
   * Seitenansicht: Das Heben des Beckens ist von oben nicht zu erkennen.
   * Gelenke in Ruhe: Schulter (150,324), Hüfte (300,322), Knie (392,215), Knöchel (418,345).
   * Die Winkel in "up" sind so berechnet, dass Beinlängen und Fuß gleich bleiben.
   */
  let { position = 'auto' }: { position?: 'up' | 'down' | 'auto' } = $props();
</script>

<svg viewBox="0 0 500 500" aria-hidden="true" class={position} stroke-linecap="round" stroke-linejoin="round">
  <rect class="floor" y="368" width="500" height="132" />
  <rect class="mat" x="14" y="368" width="472" height="20" rx="8" />
  <ellipse class="shadow" cx="290" cy="374" rx="74" ry="5" />

  <g class="line skin"><path d="M384 366Q396 330 404 326H432Q436 344 468 352 484 358 482 368H388Z" /></g>
  <g class="head" transform="translate(62 328) rotate(-90)">
    <path class="line skin" d="M-8 -44C18 -46 30 -30 30 -14L31 -6 42 9Q43 15 34 15L36 21 32 25 35 30Q35 43 20 43L6 40 4 70H-28L-28 20C-44 0 -40 -42 -8 -44Z" />
    <path class="line hair" d="M29 -20C32 -48 -18 -56 -35 -28 -45 -8 -40 14 -28 26L-15 18 -13 -4Q-2 -4 2 -12L8 -26Q18 -28 29 -20Z" />
    <path class="line skin" d="M-12 0C-4 -6 4 0 1 8 -1 16 -9 18 -11 12Z" />
    <path class="thin" d="M17 -3Q22 1 28 -2M25 25 32 25M16 -11Q22 -15 28 -12" />
  </g>

  <!-- Erst alle Konturen, dann alle Flächen: So entsteht an den Gelenken keine Trennlinie. -->
  {#each ['outline', 'fill'] as pass}
    <g class="pants {pass}">
      <g transform="translate(418 345)"><g class="shin"><path d="M-22 -4 14 0Q16 -60 6 -130A30 30 0 0 0 -56 -126Q-44 -50 -22 -4Z" /></g></g>
      <g transform="translate(300 322)"><g class="thigh"><path d="M-34 -30 66 -121A31 31 0 0 1 117 -88L36 28A46 46 0 0 1 -34 -30Z" /></g></g>
      <g transform="translate(150 324)"><g class="torso"><path d="M96 -37C120 -40 140 -46 160 -44A46 46 0 0 1 160 43L96 41Z" /></g></g>
    </g>
  {/each}
  <g transform="translate(150 324)">
    <g class="torso">
      <path class="line shirt" d="M-34 -30C-10 -46 40 -50 112 -38Q116 0 112 42C60 44 20 46 -26 42Q-46 6 -34 -30Z" />
      <path class="shirt-shade" d="M111 24C60 28 10 28 -34 20L-26 41C20 45 60 43 111 41Z" />
      <g class="glow"><Glow x={150} rx={84} /></g>
      <path class="bone" d="M122 -26C140 -38 166 -30 170 -14 178 -6 174 8 162 8 166 22 156 32 146 26 144 14 138 10 132 4 120 -2 114 -16 122 -26ZM150 12A6 6 0 1 0 151 12Z" />
    </g>
  </g>
  <g>
    <path class="line skin" d="M170 332C200 336 236 340 262 346 284 344 306 350 316 360 316 368 300 368 284 367L254 366C224 366 190 364 164 356Z" />
    <path class="line shirt" d="M134 318C150 304 176 310 200 322Q204 346 192 362 160 362 142 350 128 336 134 318Z" />
    <path class="thin" d="M284 354Q300 356 308 364" />
  </g>

  <g class="arrow-up"><Arrow x={262} y={176} angle={-90} size={1.6} /></g>
  <g class="arrow-down"><Arrow x={318} y={246} angle={90} size={1.6} /></g>
</svg>

<style>
  svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border-radius: 28px; background: #80a0c7; }
  .floor { fill: #6a8bb6; }
  .mat { fill: #3d5d82; }
  .shadow { fill: #0b1730; opacity: 0; }
  .line { stroke: #0b1730; stroke-width: 2.5; }
  .thin { fill: none; stroke: #0b1730; stroke-width: 2.2; }
  .skin { fill: #f7b997; }
  .hair { fill: #111f38; }
  .shirt { fill: #4f80b4; }
  .shirt-shade { fill: #3a689f; }
  .pants { fill: #253349; }
  .pants.outline { stroke: #0b1730; stroke-width: 5; }
  .bone { fill: #dbe8f8; fill-rule: evenodd; stroke: #8fb0d8; stroke-width: 2; opacity: 0.45; }
  .glow { opacity: 0; }

  .torso, .thigh, .shin { transform-origin: 0 0; }
  .torso, .thigh, .shin, .glow, .shadow { transition: transform 0.25s ease, opacity 0.25s ease; }
  .up .torso { transform: rotate(-12deg); }
  .up .thigh { transform: translate(-3.7px, -31.1px) rotate(15.6deg); }
  .up .shin { transform: rotate(9.4deg); }
  .up .glow { opacity: 0.7; }
  .up .shadow { opacity: 0.3; }
  .up .arrow-down, .down .arrow-up { opacity: 0; }

  .auto .torso, .auto .thigh, .auto .shin, .auto .glow, .auto .shadow { animation: 0.96s ease-in-out infinite alternate; }
  .auto .torso { animation-name: torso; }
  .auto .thigh { animation-name: thigh; }
  .auto .shin { animation-name: shin; }
  .auto .glow { animation-name: glow; }
  .auto .shadow { animation-name: shadow; }
  @keyframes torso { to { transform: rotate(-12deg); } }
  @keyframes thigh { from { transform: translate(0, 0) rotate(0deg); } to { transform: translate(-3.7px, -31.1px) rotate(15.6deg); } }
  @keyframes shin { to { transform: rotate(9.4deg); } }
  @keyframes glow { to { opacity: 0.7; } }
  @keyframes shadow { to { opacity: 0.3; } }

  @media (prefers-reduced-motion: reduce) {
    .torso, .thigh, .shin, .glow, .shadow { transition: none; }
    .auto :is(.torso, .thigh, .shin, .glow, .shadow) { animation: none; }
  }
</style>
