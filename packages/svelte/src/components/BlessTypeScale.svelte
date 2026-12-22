<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTypeStep {
    name: string;
    size: string;
    lineHeight?: string;
    weight?: number | string;
  }

  export const TOKENS: BlessTypeStep[] = [
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "headline",
    "display",
  ].map((t) => ({
    name: `--bless-text-${t}`,
    size: `var(--bless-text-${t})`,
    lineHeight:
      t === "headline" || t === "display"
        ? "var(--bless-leading-none)"
        : "var(--bless-leading-tight)",
  }));

  export interface BlessTypeScaleProps extends BlessExpressionOptions {
    steps?: BlessTypeStep[];
    sample?: string;
    labels?: Partial<{ title: string; size: string; line: string }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessTypeScale.css";

  let {
    expression,
    expressionMotion,
    steps,
    sample = "Home Studio, real sound",
    labels,
    class: className = "",
    ...rest
  }: BlessTypeScaleProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTypeScale");
  const text = $derived({
    title: "Type scale",
    size: "size",
    line: "line",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const list = $derived(steps ?? TOKENS);
  let root = $state<HTMLElement | undefined>();
  let measured = $state<{ px: string; lh: string }[]>([]);

  function measure() {
    measured = [...(root?.querySelectorAll<HTMLElement>(".bless-typescale__sample") ?? [])].map(
      (el) => {
        const s = getComputedStyle(el);
        const px = parseFloat(s.fontSize);
        const lh = parseFloat(s.lineHeight);
        return {
          px: `${Math.round(px * 10) / 10}px`,
          lh: Number.isFinite(lh) ? `${Math.round(lh * 10) / 10}px` : s.lineHeight,
        };
      },
    );
  }

  $effect(() => {
    if (typeof window === "undefined") return;
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  });

  // Measure again when the steps change. Do not read `measured` here, or the write loops.
  $effect(() => {
    list;
    if (typeof window !== "undefined") measure();
  });
</script>

<section
  bind:this={root}
  class={["bless-typescale", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#each list as s, i (s.name)}
    <div class="bless-typescale__row">
      <div class="bless-typescale__meta">
        <code class="bless-typescale__name">{s.name}</code>
        {#if measured[i]}
          <span class="bless-typescale__px">
            {text.size}
            {measured[i]!.px} · {text.line}
            {measured[i]!.lh}
          </span>
        {/if}
      </div>
      <p
        class="bless-typescale__sample"
        style:font-size={s.size}
        style:line-height={s.lineHeight}
        style:font-weight={s.weight}
      >
        {sample}
      </p>
    </div>
  {/each}
</section>
