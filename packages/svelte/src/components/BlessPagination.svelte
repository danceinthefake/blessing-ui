<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPaginationLabels {
    prev: string;
    next: string;
    page: (page: number) => string;
  }

  export interface BlessPaginationProps extends BlessExpressionOptions {
    total: number;
    /** current page (1-based) */
    value?: number;
    /** pages shown either side of current */
    siblings?: number;
    label?: string;
    /** render <a href> using this fn instead of buttons */
    href?: (page: number) => string;
    labels?: Partial<BlessPaginationLabels>;
    onchange?: (page: number) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import { tick } from "svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import BlessSkew from "./BlessSkew.svelte";
  import "@blessing-ui/core/styles/components/BlessPagination.css";

  let {
    expression,
    expressionMotion,
    total,
    value = $bindable(1),
    siblings = 1,
    label = "Pagination",
    href,
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessPaginationProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
  const pack = useLabelPack("BlessPagination");
  const text = $derived<BlessPaginationLabels>({
    prev: "Previous",
    next: "Next",
    page: (n: number) => `Page ${n}`,
    ...(pack() as Partial<BlessPaginationLabels>),
    ...labels,
  });

  const items = $derived.by<(number | "…")[]>(() => {
    const t = total;
    const cur = value;
    const s = siblings;
    if (t <= 2 * s + 5) return Array.from({ length: t }, (_, i) => i + 1);
    const left = Math.max(2, cur - s);
    const right = Math.min(t - 1, cur + s);
    const out: (number | "…")[] = [1];
    if (left > 2) out.push("…");
    for (let i = left; i <= right; i++) out.push(i);
    if (right < t - 1) out.push("…");
    out.push(t);
    return out;
  });

  const prevTag = $derived(
    link(href && value > 1 ? href(value - 1) : undefined, undefined, "button"),
  );
  const nextTag = $derived(
    link(href && value < total ? href(value + 1) : undefined, undefined, "button"),
  );

  let nav = $state<HTMLElement | undefined>();

  async function go(p: number, e: MouseEvent) {
    if (p < 1 || p > total) return;
    const from = e.currentTarget as HTMLButtonElement;
    const held = document.activeElement === from;
    const changed = p !== value;
    value = p;
    if (changed) onchange?.(p);
    await tick();
    // a number can move to another slot, and an arrow stops at the last page
    const moved = !from.matches(".bless-pagination__btn--nav") || from.disabled;
    // leave the focus alone if the caller sent it to the new page
    if (held && moved && [from, document.body].includes(document.activeElement as HTMLElement)) {
      nav?.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
    }
  }
</script>

<nav
  bind:this={nav}
  class={["bless-pagination", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...appearance}
  data-bless-view="list"
>
  <ul role="list" class="bless-pagination__list">
    <li>
      <BlessSkew
        as={prevTag.is}
        {...prevTag.attrs}
        type={href ? undefined : "button"}
        class="bless-pagination__btn bless-pagination__btn--nav"
        aria-label={text.prev}
        disabled={value <= 1 || undefined}
        onclick={(e: MouseEvent) => {
          if (!href) go(value - 1, e);
        }}
      >
        <BlessIcon name="chevron-left" size="sm" />
      </BlessSkew>
    </li>
    {#each items as it, i (i)}
      <li>
        {#if it === "…"}
          <span class="bless-pagination__ellipsis" aria-hidden="true">…</span>
        {:else}
          {@const itemTag = link(href ? href(it) : undefined, undefined, "button")}
          <BlessSkew
            as={itemTag.is}
            {...itemTag.attrs}
            type={href ? undefined : "button"}
            class={["bless-pagination__btn", it === value ? "bless-pagination__btn--current" : ""]
              .filter(Boolean)
              .join(" ")}
            color={it === value ? "accent" : "none"}
            aria-current={it === value ? "page" : undefined}
            aria-label={text.page(it)}
            onclick={(e: MouseEvent) => {
              if (!href) go(it, e);
            }}
          >
            {it}
          </BlessSkew>
        {/if}
      </li>
    {/each}
    <li>
      <BlessSkew
        as={nextTag.is}
        {...nextTag.attrs}
        type={href ? undefined : "button"}
        class="bless-pagination__btn bless-pagination__btn--nav"
        aria-label={text.next}
        disabled={value >= total || undefined}
        onclick={(e: MouseEvent) => {
          if (!href) go(value + 1, e);
        }}
      >
        <BlessIcon name="chevron-right" size="sm" />
      </BlessSkew>
    </li>
  </ul>
</nav>
