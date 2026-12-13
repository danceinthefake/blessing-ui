<script lang="ts">
import { BlessMiniPlayer } from "blessing-ui";
import { art } from "./_data";

// the app drives a real <audio> element and passes its time here
let playing = $state(false);
let position = $state(754);
let said = $state("");
</script>

<BlessMiniPlayer bind:playing={playing} bind:position={position} title="Episode 41: the final edit" artist="Home Studio" image={art('🎙️', 'f3e1e7')} duration={2640} style="max-width: 560px" onprevious={(e) => { (() => { said = 'Previous' })() }} onnext={(e) => { (() => { said = 'Next' })() }} onopen={(e) => { (() => { said = 'Open the full player' })() }} />{#if said}
<p style="margin-top: 12px">{said}</p>
{/if}
