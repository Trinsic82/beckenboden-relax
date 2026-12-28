<script lang="ts">
  /* Röntgen-Overlay des Beckens in Vorderansicht, Koordinaten wie in BodyTop. */
  let { opacity = 0.4 }: { opacity?: number } = $props();
</script>

<g {opacity} fill="#dbe8f8" stroke="#8fb0d8" stroke-width="2.5" stroke-linejoin="round">
  <path d="M352 1004Q385 994 418 1004L402 1066Q385 1094 368 1066Z" />
  {#each [undefined, 'matrix(-1 0 0 1 770 0)'] as side}
    <path transform={side} fill-rule="evenodd" d="M416 1012C436 982 492 966 528 984 548 1008 530 1050 498 1074 506 1092 488 1104 480 1112 476 1132 462 1152 444 1146 430 1138 418 1124 393 1118L392 1092C412 1092 430 1090 440 1080 440 1056 424 1040 416 1012ZM424 1106C436 1094 456 1098 458 1112 458 1128 446 1130 438 1124Z" />
  {/each}
</g>
