<script lang="ts">
  import { BlessButton } from "blessing-ui";

  let pending = $state(false);
  let saved = $state(false);

  async function save() {
    if (pending) return;
    pending = true;
    await new Promise((resolve) => setTimeout(resolve, 800));
    saved = true;
    pending = false;
  }
</script>

<p role="status">
  {pending
    ? "Saving…"
    : saved
      ? "Saved in this example. No hours sent."
      : "Friday, 9 hours. Unsaved."}
</p>
<BlessButton loading={pending} onclick={save}>
  {saved ? "Save again" : "Save draft"}
</BlessButton>
