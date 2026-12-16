<script lang="ts">
  import { BlessSortable } from "blessing-ui";
  let eps = $state([
    "第1話 プロローグ",
    "第2話 運命の出会い",
    "第3話 フラグの立たない",
    "第4話 冴えない彼女",
  ]);
</script>

<div class="col" style="max-width: 420px">
  <BlessSortable bind:value={eps} label="Episodes" rowKey={(s: string) => s} />
  <small>drag the grip, or focus it and press Space, then ↑ ↓</small>
</div>
