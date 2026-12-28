<script lang="ts" module>
  /** Übungen mit gezeichneter Figur auf der Intro-Seite. Die übrigen nutzen static/image/intro-<id>.png. */
  const ids = ['zwerchfellatmung', 'wellen-loslassen', 'reverse-kegel', 'anspannen-loslassen', '4-7-8-atmung', 'knie-wackeln', 'becken-trampolin'];
  export const hasFigure = (id: string) => ids.includes(id);
</script>

<script lang="ts">
  import Arrow from './Arrow.svelte';
  import Glow from './Glow.svelte';
  import BodyTop from './BodyTop.svelte';
  import KneesFigure from './KneesFigure.svelte';
  import PelvisBones from './PelvisBones.svelte';
  import PelvisLiftFigure from './PelvisLiftFigure.svelte';

  let { id }: { id: string } = $props();
  const mirror = 'matrix(-1 0 0 1 770 0)';
</script>

{#if id === 'knie-wackeln'}
  <KneesFigure />
{:else if id === 'becken-trampolin'}
  <PelvisLiftFigure />
{:else if id === 'zwerchfellatmung'}
  <BodyTop crop={[150, 600, 470]} arm="belly">
    {#snippet overlay()}
      <g transform="translate(400 890)">
        <g class="belly">
          <g class="glow"><Glow rx={135} /></g>
          <circle class="ring" r="104" /><circle class="ring faint" r="130" />
        </g>
      </g>
    {/snippet}
  </BodyTop>
{:else if id === '4-7-8-atmung'}
  <BodyTop crop={[225, 175, 320]}>
    {#snippet front()}
      <g class="nose">
        <g class="glow small"><Glow x={385} y={312} rx={44} /></g>
        {#each [undefined, mirror] as side}
          <g transform={side}><path class="air" pathLength="100" d="M292 392C300 350 330 336 362 322" /><path class="tip" d="M352 317 366 320 357 331" /></g>
        {/each}
      </g>
      <g class="mouth">
        <g class="glow small"><Glow x={385} y={348} rx={44} /></g>
        <path class="air" pathLength="100" d="M385 368V462" /><path class="tip" d="M376 455 385 465 394 455" />
        {#each [undefined, mirror] as side}
          <g transform={side}><path class="air" pathLength="100" d="M372 368C366 400 352 425 334 444" /><path class="tip" d="M335 432 332 446 346 443" /></g>
        {/each}
      </g>
    {/snippet}
  </BodyTop>
{:else}
  <BodyTop crop={[185, 905, 400]}>
    {#snippet front()}
      <PelvisBones />
      <g transform="translate(385 1140)">
        <g class="floor {id}">
          <g class="glow"><Glow rx={112} ry={62} /></g>
          <g class="glow tension"><Glow rx={112} ry={62} color="var(--tension)" /></g>
          <path class="muscle" d="M-62 -10Q0 26 62 -10 60 12 36 22 0 36 -36 22 -60 12 -62 -10Z" />
          <path class="fibre" d="M-50 2Q0 30 50 2M-38 13Q0 33 38 13" />
        </g>
        {#if id === 'wellen-loslassen'}
          {#each [0, 1, 2] as wave}<path class="wave" style:animation-delay="{wave * 0.7}s" d="M-70 44Q-52 32 -35 44T0 44 35 44 70 44" />{/each}
        {/if}
      </g>
      {#if id !== 'wellen-loslassen'}
        {#each [undefined, mirror] as side}
          <g transform={side}>
            {#if id === 'anspannen-loslassen'}<g class="inward"><Arrow x={468} y={1144} angle={180} size={0.9} color="var(--tension-deep)" /></g>{/if}
            <g class="outward {id}"><Arrow x={506} y={1172} angle={25} size={0.9} /></g>
          </g>
        {/each}
      {/if}
    {/snippet}
  </BodyTop>
{/if}

<style>
  .glow { opacity: 0.7; }
  .glow.small { opacity: 0.55; }
  .glow.tension { opacity: 0; }

  /* Bauch hebt sich beim Einatmen. */
  .ring { fill: none; stroke: var(--accent); stroke-width: 3; opacity: 0.9; }
  .ring.faint { opacity: 0.4; }
  .belly { transform-origin: 0 0; animation: belly 8s ease-in-out infinite; }
  @keyframes belly { 0%, 100% { transform: scale(0.68); opacity: 0.5; } 40% { transform: scale(1); opacity: 1; } }

  /* Luftstrom: durch die Nase ein, Pause, durch den Mund aus (verkürzt, im Verhältnis 4-7-8 angedeutet). */
  .air, .tip { fill: none; stroke: #fff; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
  .air { stroke-dasharray: 100; }
  .nose, .mouth { --t: 9s; animation: var(--t) linear infinite; }
  .nose { animation-name: nose; }
  .mouth { animation-name: mouth; }
  .nose .air { animation: draw-in var(--t) ease-in-out infinite; }
  .mouth .air { animation: draw-out var(--t) ease-in-out infinite; }
  .nose .tip { animation: tip-in var(--t) linear infinite; }
  .mouth .tip { animation: tip-out var(--t) linear infinite; }
  @keyframes nose { 0% { opacity: 0; } 4%, 24% { opacity: 1; } 30%, 100% { opacity: 0; } }
  @keyframes mouth { 0%, 52% { opacity: 0; } 57%, 92% { opacity: 1; } 98%, 100% { opacity: 0; } }
  @keyframes draw-in { 0% { stroke-dashoffset: 100; } 22%, 100% { stroke-dashoffset: 0; } }
  @keyframes draw-out { 0%, 53% { stroke-dashoffset: 100; } 88%, 100% { stroke-dashoffset: 0; } }

  @keyframes tip-in { 0%, 15% { opacity: 0; } 20%, 100% { opacity: 1; } }
  @keyframes tip-out { 0%, 77% { opacity: 0; } 84%, 100% { opacity: 1; } }

  /* Beckenboden: Apricot = angespannt, Mint = gelöst. */
  .floor { transform-origin: 0 0; --t: 8s; animation: tense var(--t) ease-in-out infinite; }
  .muscle { animation: tint var(--t) ease-in-out infinite; }
  .floor .glow { animation: fade-out var(--t) ease-in-out infinite; }
  .floor .glow.tension { animation-name: fade-in; }
  .muscle { fill: var(--accent); stroke: #fff; stroke-width: 2.5; stroke-opacity: 0.7; }
  .fibre { fill: none; stroke: #fff; stroke-width: 2; opacity: 0.55; stroke-linecap: round; }
  .floor.reverse-kegel { animation-name: widen; }
  .floor.reverse-kegel .glow, .floor.reverse-kegel .muscle { animation: none; }
  @keyframes tense { 0%, 100% { transform: scale(1.08); } 18%, 34% { transform: translateY(-7px) scale(0.8); } 75% { transform: scale(1.08); } }
  @keyframes tint { 0%, 100% { fill: var(--accent); } 18%, 34% { fill: var(--tension); } 65% { fill: var(--accent); } }
  @keyframes fade-out { 0%, 100% { opacity: 0.7; } 18%, 34% { opacity: 0; } 65% { opacity: 0.7; } }
  @keyframes fade-in { 0%, 100% { opacity: 0; } 18%, 34% { opacity: 0.7; } 65% { opacity: 0; } }
  @keyframes widen { 0%, 100% { transform: scale(0.9); } 38% { transform: translateY(5px) scale(1.2); } }

  .inward { animation: inward 8s ease-in-out infinite; }
  .outward { animation: outward 8s ease-in-out infinite; }
  .outward.reverse-kegel { animation-name: outward-early; }
  @keyframes inward { 0% { opacity: 0; } 10%, 30% { opacity: 1; } 38%, 100% { opacity: 0; } }
  @keyframes outward { 0%, 38% { opacity: 0; } 50%, 75% { opacity: 1; } 90%, 100% { opacity: 0; } }
  @keyframes outward-early { 0% { opacity: 0; } 12%, 38% { opacity: 1; } 55%, 100% { opacity: 0; } }

  .wave { fill: none; stroke: #fff; stroke-width: 5; stroke-linecap: round; opacity: 0; animation: wave 8s ease-in-out infinite; }
  @keyframes wave { 0%, 36% { opacity: 0; transform: translateY(0); } 48% { opacity: 0.95; } 72%, 100% { opacity: 0; transform: translateY(72px); } }

  /* Ohne Bewegung bleibt ein ruhiges Standbild mit allen Hinweisen. */
  @media (prefers-reduced-motion: reduce) {
    .belly, .nose, .mouth, .air, .tip, .floor, .floor .glow, .muscle, .inward, .outward, .wave { animation: none !important; }
    .wave { opacity: 0.8; }
    .wave:nth-of-type(2) { transform: translateY(24px); opacity: 0.55; }
    .wave:nth-of-type(3) { transform: translateY(48px); opacity: 0.3; }
    .inward { opacity: 0; }
  }
</style>
