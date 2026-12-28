<script lang="ts">
  /*
   * Figur in Draufsicht, Kopf oben, im Stil von static/image/intro-zwerchfell-triggern.png.
   * Alle Koordinaten entsprechen diesem Bild (768 px breit, Körpermitte x = 385).
   * Die Person liegt auf dem Rücken: Ihre linke Seite ist im Bild rechts.
   */
  import type { Snippet } from 'svelte';

  type Props = {
    /** Bildausschnitt: linke obere Ecke und Kantenlänge. */
    crop: [x: number, y: number, size: number];
    /** Linker Arm: neben dem Körper, Hand am Rippenbogen oder auf dem Bauch. */
    arm?: 'side' | 'ribs' | 'belly';
    /** Ersetzt die gestreckten Beine. */
    legs?: Snippet;
    mirrored?: boolean;
    /** Liegt auf dem Körper, aber unter dem angewinkelten Arm. */
    overlay?: Snippet;
    /** Liegt über allem. */
    front?: Snippet;
  };
  let { crop, arm = 'side', legs, mirrored = false, overlay, front }: Props = $props();

  const mirror = 'matrix(-1 0 0 1 770 0)';
  const torsoSide = 'M304 424C250 446 180 462 150 500 122 540 118 600 108 664Q150 697 205 693L203 640 218 790C222 860 217 950 206 1012Q385 1052 564 1012C553 950 548 860 552 790L567 640 565 693Q620 697 662 664C652 600 648 540 620 500 590 462 520 446 466 424Q440 474 385 474T304 424Z';
  /* Der linke Ärmel folgt dem angewinkelten Arm. */
  const torsoBent = 'M304 424C250 446 180 462 150 500 122 540 118 600 108 664Q150 697 205 693L203 640 218 790C222 860 217 950 206 1012Q385 1052 564 1012C553 950 548 860 552 790L567 646 594 680Q650 668 689 618C668 580 645 530 620 500 590 462 520 446 466 424Q440 474 385 474T304 424Z';
  const torso = $derived(arm === 'side' ? torsoSide : torsoBent);
  const sideArm = 'M108 668C104 720 103 750 98 785 88 830 84 870 88 940L93 1060C90 1100 90 1130 91 1158 100 1180 106 1200 116 1212L160 1236C166 1239 170 1233 167 1227 175 1228 174 1218 169 1212 170 1204 166 1200 160 1198L154 1194C160 1200 176 1198 174 1186 172 1160 172 1130 166 1112 160 1090 148 1080 143 1068 142 1010 160 960 176 890 188 840 184 760 204 694Q150 697 108 668Z';
  const shift = $derived(arm === 'belly' ? 'matrix(1 -.2 0 1 0 128)' : undefined);
</script>

<svg viewBox="0 0 {crop[2]} {crop[2]}" style:--line={Math.sqrt(crop[2]) / 9} aria-hidden="true">
  <g transform={mirrored ? `translate(${crop[2]} 0) scale(-1 1)` : undefined}>
    <g transform="translate({-crop[0]} {-crop[1]})" stroke-linecap="round" stroke-linejoin="round">
      <rect class="edge" x="60" y="82" width="650" height="1500" rx="34" />
      <rect class="mat" x="67" y="88" width="636" height="1488" rx="28" />

      <g class="shadow" transform="translate(11 9)">
        <path d="M286 200C286 90 482 90 482 200 482 250 490 260 486 290 482 330 465 325 452 370V430H318V370C290 320 286 260 286 200Z" />
        <path d={torso} />
        <path d={sideArm} />
        {#if arm === 'side'}<path d={sideArm} transform={mirror} />{/if}
        {#if !legs}<path d="M207 1010 193 1200 201 1600H569L577 1200 563 1010Z" />{/if}
      </g>

      <!-- Kopf -->
      <path class="skin line" d="M320 360V395Q319 414 300 428 385 540 470 428 451 414 450 395V360Z" />
      <path class="shade" d="M321.500 372Q350 408 385 408T448.500 372V398Q420 428 385 428T321.500 398Z" />
      {#each [undefined, mirror] as side}
        <path class="skin line" transform={side} d="M307 264C292 252 281 262 283 286 286 312 296 328 310 325Z" />
      {/each}
      <path class="skin line" d="M305 235C303 300 307 330 316 352 330 385 360 404 385 404S440 385 453 352C463 330 467 300 465 235 461 200 452 180 440 172H325Z" />
      <path class="hair line" d="M304 262C290 230 282 180 297 158L303 151C325 122 372 104 412 117 445 118 482 148 479 190 479 225 472 245 466 262 464 230 460 195 440 174 400 180 350 173 325 180 312 195 314 225 304 262Z" />
      <path class="shine" d="M314 152C350 132 390 150 440 154 420 166 350 158 314 168Z" />
      <path class="brow" d="M318 245Q340 233 364 241M405 241Q428 233 451 245" />
      <path class="thin" d="M327 267Q344 275 361 267M408 267Q425 275 442 267M365 304Q361 314 370 317 385 322 400 317 409 314 405 304M356 346Q385 344 413 346M372 358Q385 361 397 358" />

      <!-- Arme neben dem Körper -->
      {#each arm === 'side' ? [undefined, mirror] : [undefined] as side}
        <g transform={side}>
          <path class="skin line" d={sideArm} />
          <path class="shade" d="M182 700C178 760 182 830 168 880 150 950 130 1010 141 1064 140 1010 158 960 174 890 186 840 182 760 202 696Z" />
          <path class="thin" d="M136 1130 142 1147Q134 1150 134 1172 146 1190 160 1198M101 1155C106 1180 116 1200 130 1214M143 1192Q155 1200 169 1212M140 1203Q155 1214 167 1227" />
        </g>
      {/each}

      <!-- Beine (gestreckt) oder angewinkelt -->
      {#if !legs}
        <path class="pants line" d="M207 1005C196 1080 192 1160 193 1230L201 1600H345L385 1180 425 1600H569L577 1230C578 1160 574 1080 563 1005Z" />
      {:else}
        {@render legs()}
        <path class="pants" d="M207 1005C200 1040 196 1070 197 1094L250 1125H520L573 1094C574 1070 570 1040 563 1005Z" />
        <path class="line" d="M207 1005C200 1040 196 1070 197 1094M563 1005C570 1040 574 1070 573 1094" />
      {/if}
      <path class="pants-shade" d="M205 1016Q385 1056 565 1016L567 1030Q385 1074 203 1030Z" />

      <path class="shirt line" d={torso} />
      {#each [undefined, mirror] as side}
        <path class="shirt-shade" transform={side} d="M205 650 219 790C223 860 218 950 208 1010L240 1017C222 1000 238 950 240 880 242 800 232 700 205 650Z" />
        <path class="thin" transform={side} d="M193 590Q196 630 204 660M188 610Q198 630 203 648" />
      {/each}

      {@render overlay?.()}

      {#if arm !== 'side'}
        <g transform={shift}>
          <path class="shadow-on-body" d="M552 780V855L521 872 480 900 430 906Q396 900 366 840L380 790 450 765Z" transform="translate(-6 12)" />
        </g>
        <!-- Hand und Unterarm; auf dem Bauch liegt die Hand tiefer, der Ellbogen bleibt. -->
        <path class="skin line" d={arm === 'belly'
          ? 'M689 618L708 653C725 690 736 710 743 740 755 780 745 802 700 826 660 846 600 856 553 868 520 876 505 900 457 928Q435 940 420 942 408 940 405 933 390 932 388 919 374 916 371 902 358 897 361 885L370 881 413 858 427 851 413 853 390 865Q380 861 381 853L410 827 453 814 507 824C545 812 600 785 637 735L597 678Q650 668 689 618Z'
          : 'M689 618 708 653 735 710C748 745 754 765 743 790 735 800 715 811 700 815 660 836 600 840 553 848 520 850 505 875 457 888Q435 894 420 894 408 893 405 885 390 881 388 870 374 866 370 853 357 847 359 832L370 827 413 812 427 797 413 797 390 804Q380 800 380 795L410 775 453 771 507 792C550 785 600 765 637 735L597 678Q650 668 689 618Z'} />
        {#if arm === 'belly'}
          <path class="thin" d="M428 850 444 835M371 902 399 893 412 886M388 919 410 911 422 903M405 932 424 927 435 916M432 873 444 867M440 892 450 885M449 907 460 901M637 735Q660 720 690 719" />
          <path class="shade" d="M419 938 456 922 488 900 520 876 553 862 630 844 700 820Q732 806 746 780 752 760 744 740 742 776 700 796L620 822 540 844 510 858 470 892 410 926Z" />
        {:else}
          <path class="thin" d="M428 797 444 790M371 845 395 842 412 836M388 870 410 866 424 859M405 884 424 880 437 876M418 829 431 825M427 851 440 847M441 870 451 866M637 735Q660 720 690 719" />
          <path class="shade" d="M419 891 456 884 488 869 520 851 553 844 630 834 700 811Q732 798 742 780 750 760 744 740 740 772 700 790L620 815 540 832 510 842 470 868 410 880Z" />
        {/if}
      {/if}

      {@render front?.()}
    </g>
  </g>
</svg>

<style>
  svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border-radius: 28px; background: #111d35; }
  path, rect { fill: none; }
  .edge { fill: #3d5d82; }
  .mat { fill: #80a0c7; }
  .shadow path { fill: #6a8bb6; }
  .line { stroke: #0b1730; stroke-width: var(--line); }
  .thin { stroke: #0b1730; stroke-width: calc(var(--line) * 0.85); }
  .brow { stroke: #0b1730; stroke-width: 6; }
  .skin { fill: #f7b997; }
  .shade { fill: #e99b7d; }
  .hair { fill: #111f38; }
  .shine { fill: #2a3d5e; }
  .shirt { fill: #4f80b4; }
  .shirt-shade { fill: #3a689f; }
  .pants { fill: #253349; }
  .pants-shade { fill: #1b2738; }
  .shadow-on-body { fill: #3a689f; }
</style>
