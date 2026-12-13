<script lang="ts">
import { BlessCarousel } from "blessing-ui";
</script>

<div style="max-width: 480px"><BlessCarousel per-view={2.5} gap="8px" dots={false}>{#each Array.from({ length: 7 }, (_, n) => n + 1) as n (n)}
<div style="\n          height: 160px;\n          display: grid;\n          place-items: center;\n          font-size: 32px;\n          background: var(--bless-color-surface);\n        ">{n}</div>
{/each}
</BlessCarousel><small>perView 2.5 (peek), swipe / scroll-snap, ← →</small></div>
