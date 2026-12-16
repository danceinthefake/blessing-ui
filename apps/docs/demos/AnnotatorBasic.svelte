<script lang="ts">
  import { BlessAnnotator, type BlessRegion } from "blessing-ui";

  let marks = $state<BlessRegion[]>([
    { id: "r1", x: 0.08, y: 0.12, w: 0.34, h: 0.4, label: "Headline" },
    { id: "r2", x: 0.7, y: 0.3, label: "Logo" },
  ]);
  let selected = $state<string | null>(null);
  let tool = $state<"select" | "box" | "pin">("box");
</script>

<div class="col" style="max-width: 640px">
  <BlessAnnotator
    bind:value={marks}
    bind:selected
    bind:tool
    src="/preview-news.png"
    alt="A news page"
    label="Review marks"
  />
  <p style="margin: 0">{marks.length} marks, saved as fractions of the image.</p>
</div>
