<script lang="ts">
import { BlessContrastChecker } from "blessing-ui";

let text = $state("#c13b62");
let background = $state("#ffffff");
</script>

<BlessContrastChecker bind:text={text} bind:background={background} />
