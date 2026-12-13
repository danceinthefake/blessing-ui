<script lang="ts">
import { BlessButton, BlessModal, BlessText } from "blessing-ui";
let open = $state(false);
</script>

<BlessButton onclick={(e) => { (() => { open = true })() }}>Open modal</BlessButton><BlessModal bind:open={open} title="Blu-ray Disc BOX"><BlessText as="p">native &lt;dialog&gt;: focus trap, Esc, backdrop click, top layer.</BlessText>{#snippet footer()}
<BlessButton variant="outline" onclick={(e) => { (() => { open = false })() }}>閉じる</BlessButton><BlessButton onclick={(e) => { (() => { open = false })() }}>購入</BlessButton>{/snippet}
</BlessModal>
