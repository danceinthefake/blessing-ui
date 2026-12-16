<script lang="ts">
  import { BlessCodeBlock } from "blessing-ui";

  const files = [
    {
      name: "main.ts",
      lang: "ts",
      code: `import { mount } from "svelte";
import { BlessButton } from "blessing-ui";
import "blessing-ui/tokens.css";

mount(BlessButton, { target: document.body });
`,
    },
    {
      name: "style.css",
      lang: "css",
      code: `:root {
  --bless-color-accent: #b63c5c;
}
`,
    },
  ];
</script>

<div class="col">
  <BlessCodeBlock {files} lines="4-5" lineNumbers />
  <BlessCodeBlock filename="install" lang="sh" code="pnpm add blessing-ui svelte" />
</div>
