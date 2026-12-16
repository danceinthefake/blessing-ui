<script lang="ts">
  import { BlessOrderList } from "blessing-ui";
  let eps = $state([
    "第1話 プロローグ",
    "第2話 運命の出会い",
    "第3話 フラグの立たない",
    "第4話 冴えない彼女",
  ]);
</script>

<div class="col" style="max-width: 420px">
  <BlessOrderList bind:value={eps} rowKey={(s: string) => s} />
  <small>drag, ↑ ↓ buttons, or focus a row and Alt+↑/↓</small>
</div>
