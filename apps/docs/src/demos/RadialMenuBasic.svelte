<script lang="ts">
import { BlessRadialMenu } from "blessing-ui";

const items = [
  { id: "reply", label: "Reply", icon: "↩" },
  { id: "like", label: "Like", icon: "♥" },
  { id: "pin", label: "Pin", icon: "⚑" },
  { id: "delete", label: "Delete", icon: "✕", disabled: true },
  { id: "share", label: "Share", icon: "⇪" },
];
let last = $state("nothing yet");
</script>

<div class="col" style="max-width: 420px"><BlessRadialMenu items={items} label="Message actions" onselect={(e) => { (() => { last = e.label })() }}><div tabindex="0" style="\n          padding: 2.5rem 1rem;\n          text-align: center;\n          border: 1px dashed var(--bless-color-border);\n        ">
        Right-click here, or touch and hold, or focus and press the menu key
      </div></BlessRadialMenu><small>chose: {last}</small></div>
