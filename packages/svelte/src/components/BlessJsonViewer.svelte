<script module lang="ts">
  export interface BlessJsonViewerProps {
    value: unknown;
    openDepth?: number;
    limit?: number;
    label?: string;
    labels?: Partial<{ root: string }>;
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
    ...pack(),
    ...labels,
  });

  const nodes = $derived(
    jsonToNodes(value, text.root, { openDepth, limit }),
  );
</script>

<BlessTree class={["bless-json", className].filter(Boolean).join(" ")} {nodes} {label} {...rest} />