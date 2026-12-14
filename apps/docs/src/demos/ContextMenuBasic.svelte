<script lang="ts">
import { BlessContextMenu } from "blessing-ui";
import { menu } from "./_menu";
let last = $state("");
</script>

<BlessContextMenu items={menu} onselect={(e) => { (() => { last = 'label' in e ? e.label : '' })() }}><!-- focusable, so the Menu key and Shift+F10 open it too --><div tabindex="0" aria-label="Episode 3 script" style="display: grid; place-items: center; height: 120px; max-width: 480px; border: 1px dashed var(--bless-color-text-muted);">
      right-click, or focus and press Shift+F10 {last && `· ${last}`}</div></BlessContextMenu>
