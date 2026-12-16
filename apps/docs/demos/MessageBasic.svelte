<script lang="ts">
  import { BlessBubble, BlessButton, BlessMessage } from "blessing-ui";
</script>

<div class="col" style="max-width: 560px">
  <BlessMessage name="Megumi" time="12:01">
    <BlessBubble>おはよう。今日の予定は？</BlessBubble>{#snippet actions()}
      <BlessButton size="sm" variant="ghost">↩</BlessButton>{/snippet}
  </BlessMessage>
  <BlessMessage name="Tomoya" time="12:02" align="end">
    <BlessBubble align="end" variant="outline">脚本の続き。第3話まで。</BlessBubble>
  </BlessMessage>
  <BlessMessage name="Tomoya" align="end" compact>
    <BlessBubble align="end" variant="outline">夜までには送る。</BlessBubble>{#snippet footer()}
      Delivered{/snippet}
  </BlessMessage>
</div>
