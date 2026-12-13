<script lang="ts">
import { BlessDataView, BlessText } from "blessing-ui";
import { shots } from "./_data";
const eps = shots.map((s, i) => ({
  id: i,
  title: `第${i + 1}話`,
  src: s.src,
  air: `2019.04.${String(i + 4).padStart(2, "0")}`,
}));
</script>


