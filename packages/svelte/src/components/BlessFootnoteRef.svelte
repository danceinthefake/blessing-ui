<script module lang="ts">
  export interface BlessFootnoteRefLabels {
    note: (n: number) => string;
  }

  export interface BlessFootnoteRefProps {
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
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFootnoteRef.css";

  let {
    n,
    id = "fn",
    labels,
    class: className = "",
    ...rest
  }: BlessFootnoteRefProps = $props();

  const pack = useLabelPack("BlessFootnoteRef");
  const text = $derived<BlessFootnoteRefLabels>({
    note: (num: number) => `Note ${num}`,
    ...(pack() as Partial<BlessFootnoteRefLabels>),
    ...labels,
  });
</script>

<sup class={["bless-fnref", className].filter(Boolean).join(" ")} {...rest}>
  <a id={`${id}-ref-${n}`} href={`#${id}-${n}`} aria-label={text.note(n)}>{n}</a>
</sup>
