<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFootnoteRefLabels {
    note: (n: number) => string;
  }

  export interface BlessFootnoteRefProps extends BlessExpressionOptions {
    /** the number of the note, from 1 */
    n: number;
    /** the same id as on `BlessFootnotes` */
    id?: string;
    labels?: Partial<BlessFootnoteRefLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFootnoteRef.css";

  let {
    expression,
    expressionMotion,
    n,
    id = "fn",
    labels,
    class: className = "",
    ...rest
  }: BlessFootnoteRefProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFootnoteRef");
  const text = $derived<BlessFootnoteRefLabels>({
    note: (num: number) => `Note ${num}`,
    ...(pack() as Partial<BlessFootnoteRefLabels>),
    ...labels,
  });
</script>

<sup class={["bless-fnref", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <a id={`${id}-ref-${n}`} href={`#${id}-${n}`} aria-label={text.note(n)}>{n}</a>
</sup>
