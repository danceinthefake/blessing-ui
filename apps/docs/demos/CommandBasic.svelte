<script lang="ts">
  import { BlessButton, BlessCommand, BlessKbd, useToast } from "blessing-ui";
  import { commands } from "./_commands";
  let open = $state(false);
  const toastApi = useToast();
</script>

<div class="row">
  <BlessButton
    onclick={() => {
      open = true;
    }}
  >
    Command palette
  </BlessButton>
  <span>or press <BlessKbd keys={["⌘", "K"]} /></span>
</div>
<BlessCommand
  bind:open
  items={commands}
  onselect={(e) => {
    (() => {
      toastApi.toast({ title: e.label, color: "accent" });
    })();
  }}
>
  {#snippet footer()}
    <span><BlessKbd>↑↓</BlessKbd> navigate</span>
    <span><BlessKbd>↵</BlessKbd> select</span>
    <span><BlessKbd>esc</BlessKbd> close</span>{/snippet}
</BlessCommand>
