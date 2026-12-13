<script lang="ts">
import {
  BlessAlert,
  BlessButton,
  BlessInput,
  BlessModal,
  BlessPopover,
  BlessSwitch,
  BlessToggle,
  BlessToggleGroup,
} from "blessing-ui";
let calm = $state(false);
let flair = $state(true);
let again = $state(0);
let modal = $state(false);
let scene = $state<string | undefined>();
let name = $state("");
let tried = $state(false);
</script>


