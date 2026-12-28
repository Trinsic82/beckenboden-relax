<script lang="ts">
  /* Kleiner gebogener Pfeil. Zeigt ohne Drehung nach rechts, die Spitze liegt auf (x, y). */
  type Props = { x: number; y: number; angle?: number; size?: number; flip?: boolean; color?: string };
  let { x, y, angle = 0, size = 1, flip = false, color = 'var(--accent)' }: Props = $props();
</script>

<g transform="translate({x} {y}) rotate({angle}) scale({size} {flip ? -size : size})">
  <path d="M-42 -12Q-24 -12 -13 -5L-9 -11 0 3 -17 7 -14 1Q-26 -5 -42 -5Q-46 -8.500 -42 -12Z" fill="#fff" style:stroke={color} stroke-width="5" stroke-linejoin="round" paint-order="stroke" />
</g>
