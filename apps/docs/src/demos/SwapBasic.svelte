<script lang="ts">
import { BlessSwap } from "blessing-ui";
let on = $state(false);
</script>

<div class="row" style="gap: 24px; font-size: 28px"><BlessSwap bind:checked={on} label="Playing">{#snippet on()}
❚❚{/snippet}
{#snippet off()}
▶{/snippet}
</BlessSwap><BlessSwap label="Dark theme" effect="rotate">{#snippet on()}
☾{/snippet}
{#snippet off()}
☀{/snippet}
</BlessSwap><BlessSwap label="Liked" effect="flip">{#snippet on()}
<span style="color: var(--bless-color-accent)">♥</span>{/snippet}
{#snippet off()}
♡{/snippet}
</BlessSwap><BlessSwap label="Muted" disabled>{#snippet on()}
🔇{/snippet}
{#snippet off()}
🔈{/snippet}
</BlessSwap></div>
