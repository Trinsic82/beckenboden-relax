<script lang="ts">
  /* Weicher Lichtschein als Verlauf: CSS-Unschärfe auf SVG-Elementen ist in Safari unzuverlässig. */
  type Props = { x?: number; y?: number; rx: number; ry?: number; color?: string };
  let { x = 0, y = 0, rx, ry = rx, color = 'var(--accent)' }: Props = $props();
  const id = $props.id();
</script>

<defs>
  <radialGradient {id}>
    <stop offset="0.25" style:stop-color={color} />
    <stop offset="0.6" style:stop-color={color} stop-opacity="0.5" />
    <stop offset="1" style:stop-color={color} stop-opacity="0" />
  </radialGradient>
</defs>
<ellipse cx={x} cy={y} {rx} {ry} fill="url(#{id})" />
