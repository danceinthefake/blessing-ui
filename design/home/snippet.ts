import { examples } from "./passages.ts";
export interface Settings {
  topic: number;
  palette: string;
  expression: string;
  height: string;
  reader: boolean;
  motion: boolean;
  open: boolean;
}

export function snippet({ topic, palette, expression, height, reader, motion, open }: Settings) {
  const example = examples[topic];
  return `<script lang="ts">
  import { BlessExcerpt, provideExpression } from "blessing-ui";

  provideExpression({
    expression: "${expression}",
    expressionMotion: ${motion}
  });
  let open = $state(${open});
</script>

<!-- Set data-palette="${palette.toLowerCase()}" on the document root. -->
<BlessExcerpt
  title="${example.title}"
  subtitle="${example.subtitle}"
  maxHeight="${height}"
  reader={${reader}}
  bind:open
>
${example.paragraphs.map((p) => "  <p>" + p + "</p>").join("\n")}
</BlessExcerpt>`;
}
