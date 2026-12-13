<script lang="ts">
import { BlessButton, BlessMockup, BlessSlideItem, BlessText, useToast } from "blessing-ui";
const toastApi = useToast();
let rows = $state(["加藤恵", "英梨々", "詩羽", "美智留"]);
function remove(name: string, reset: () => void) {
  rows = rows.filter((r) => r !== name);
  toastApi.toast(`Removed ${name}`);
  reset();
}
</script>


