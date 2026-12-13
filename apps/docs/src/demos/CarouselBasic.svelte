<script lang="ts">
import { BlessCarousel } from "blessing-ui";
let slide = $state(0);
</script>

<div style="max-width: 480px"><BlessCarousel bind:value={slide} autoplay={3000} loop label="Key visuals">{#each Array.from({ length: 5 }, (_, n) => n + 1) as n (n)}
<div style="\n          height: 200px;\n          display: grid;\n          place-items: center;\n          font-size: 48px;\n          color: var(--bless-color-on-accent);\n          background: var(--bless-color-accent);\n        ">{n}</div>
{/each}
</BlessCarousel><small>slide {slide + 1} · autoplay 3s, loops, pauses on hover</small></div>
