<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFootnotesLabels {
    title: string;
    back: (n: number) => string;
  }

  export interface BlessFootnotesProps extends BlessExpressionOptions {
    /** the notes, in the order of their marks; note 1 is the first */
    notes: string[];
    /** the start of the ids: note 2 is `<id>-2`, and its mark is `<id>-ref-2`. Use the same id on each `BlessFootnoteRef`. */
    id?: string;
    labels?: Partial<BlessFootnotesLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessFootnotes.css";

  let {
    expression,
    expressionMotion,
    notes,
    id = "fn",
    labels,
    class: className = "",
    ...rest
  }: BlessFootnotesProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFootnotes");
  const text = $derived<BlessFootnotesLabels>({
    title: "Notes",
    back: (n: number) => `Back to the text of note ${n}`,
    ...(pack() as Partial<BlessFootnotesLabels>),
    ...labels,
  });
</script>

<section
  class={["bless-footnotes", className].filter(Boolean).join(" ")}
  aria-labelledby={`${id}-title`}
  {...rest}
  {...expressionFrame()}
>
  <p id={`${id}-title`} class="bless-footnotes__title">{text.title}</p>
  <ol class="bless-footnotes__list">
    {#each notes as note, i (i)}
      <li id={`${id}-${i + 1}`} class="bless-footnotes__note" tabindex="-1">
        <span>{note}</span><a
          class="bless-reference bless-footnotes__back"
          href={`#${id}-ref-${i + 1}`}
          aria-label={text.back(i + 1)}
        >
          ↩
        </a>
      </li>
    {/each}
  </ol>
</section>
