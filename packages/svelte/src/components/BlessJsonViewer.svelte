<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessLabelsFull } from "@blessing-ui/core/locales/types";

  export interface BlessJsonViewerProps extends BlessExpressionOptions {
    value: unknown;
    openDepth?: number;
    limit?: number;
    label?: string;
    labels?: Partial<BlessLabelsFull["BlessJsonViewer"]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { jsonToNodes } from "@blessing-ui/core/helpers/json";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessTree from "./BlessTree.svelte";
  import "@blessing-ui/core/styles/components/BlessJsonViewer.css";

  let {
    expression,
    expressionMotion,
    value,
    openDepth = 1,
    limit = 100,
    label = "JSON",
    labels,
    class: className = "",
    ...rest
  }: BlessJsonViewerProps = $props();

  const pack = useLabelPack("BlessJsonViewer");
  const text = $derived({
    root: "root",
    ...(pack() as Partial<BlessLabelsFull["BlessJsonViewer"]>),
    ...labels,
  });

  const nodes = $derived(
    jsonToNodes(value, text.root, { openDepth, limit, more: text.more, circular: text.circular }),
  );
</script>

<BlessTree
  class={["bless-json", className].filter(Boolean).join(" ")}
  {nodes}
  {label}
  {...rest}
  {expression}
  {expressionMotion}
/>
