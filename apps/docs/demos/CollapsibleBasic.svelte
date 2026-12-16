<script lang="ts">
  import { BlessCollapsible } from "blessing-ui";
  let open = $state(false);
</script>

<div class="col">
  <BlessCollapsible bind:open title="Standalone collapsible">
    Native &lt;details&gt;; open = {open}
  </BlessCollapsible>
  <BlessCollapsible title="Disabled" disabled>hidden</BlessCollapsible>
</div>
