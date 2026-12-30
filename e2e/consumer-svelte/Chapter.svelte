<script lang="ts">
  import {
    BlessButton,
    BlessCard,
    provideExpression,
    useExpression,
    type BlessExpressionOptions,
  } from "blessing-ui";

  const application = useExpression();
  let section = $state<BlessExpressionOptions>({ expression: "composition" });
  const chapter = provideExpression(() => section);
  let read = $state(false);
</script>

<BlessCard>
  <h2>The last train</h2>
  <p role="status">{read ? "Read" : "Unread"}</p>
  <BlessButton expression="dialogue" onclick={() => (read = !read)}>
    {read ? "Undo" : "Mark as read"}
  </BlessButton>
</BlessCard>

<p>Application {application().expression}, chapter {chapter().expression}</p>
<button type="button" onclick={() => (section = {})}>Follow application</button>
