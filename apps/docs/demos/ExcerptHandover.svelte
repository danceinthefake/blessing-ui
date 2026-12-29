<script lang="ts">
  import { BlessExcerpt } from "blessing-ui";
  let open = $state(false);
</script>

<BlessExcerpt
  title="Friday handover"
  subtitle="Evening team at the packing desk"
  maxHeight="8rem"
  alwaysControls
  bind:open
>
  <p>
    The labels for order 204 arrived after the last collection. All six boxes are sealed and waiting
    on shelf B. Leave them there until the collection is confirmed.
  </p>
  <p>
    The evening team checked the delivery address against the invoice. The address is correct. The
    old labels in the top drawer have been marked void.
  </p>
  <p>
    Rina will call the courier at 08:30. She will post the collection number in the dispatch log.
  </p>
  <p>Once the number appears, scan the six new labels and move the boxes to the loading bay.</p>
</BlessExcerpt>
<p role="status"><code>open = {String(open)}</code></p>
