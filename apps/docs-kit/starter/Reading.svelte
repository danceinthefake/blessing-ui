<script>
  import { provideExpression } from "blessing-ui";
  import Excerpt from "./Excerpt.svelte";
  import presentation from "./presentation.json";

  provideExpression(presentation);
</script>

<Excerpt />
