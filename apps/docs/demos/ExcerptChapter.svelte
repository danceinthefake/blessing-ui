<script lang="ts">
  import { BlessExcerpt } from "blessing-ui";
  let open = $state(false);
</script>

<BlessExcerpt
  title="The last train"
  subtitle="Chapter 4 of Maya’s draft"
  maxHeight="8rem"
  alwaysControls
  bind:open
>
  <p>
    The doors had closed when the conductor leaned out and raised a hand. Across the tracks, a girl
    in a blue coat was running down the stairs.
  </p>
  <p>
    I looked at the clock. The last train never waited. The girl reached the platform and stopped,
    breathless, on the wrong side of the tracks.
  </p>
  <p>
    Then she lifted a little red flag. The conductor waved his own. Behind me an old man laughed.
  </p>
  <p>“Her father retires tonight,” he said. “He promised she could send him off.”</p>
</BlessExcerpt>
<p role="status"><code>open = {String(open)}</code></p>
