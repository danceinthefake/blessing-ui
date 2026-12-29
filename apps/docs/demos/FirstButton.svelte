<script lang="ts">
  import { BlessButton } from "blessing-ui";

  let read = $state(false);
</script>

<strong>Chapter 4, The last train</strong>
<p role="status">{read ? "Read" : "Unread"}</p>
<BlessButton variant="outline" onclick={() => (read = !read)}>
  {read ? "Undo" : "Mark as read"}
</BlessButton>
