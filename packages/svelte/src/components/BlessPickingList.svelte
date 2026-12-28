<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPickLine {
    id: string;
    sku: string;
    name: string;
    location: string;
    quantity: number;
    picked?: number;
  }

  export interface BlessPickingListLabels {
    title: string;
    scan: string;
    progress: (picked: number, total: number) => string;
    done: string;
    unknown: (code: string) => string;
    tooMany: (name: string) => string;
    picked: (name: string, n: number, q: number) => string;
    add: (name: string) => string;
    remove: (name: string) => string;
  }

  export interface BlessPickingListProps extends BlessExpressionOptions {
    order?: string;
    labels?: Partial<BlessPickingListLabels>;
    value?: BlessPickLine[];
    onfinish?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSkuField from "./BlessSkuField.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPickingList.css";

  let {
    expression,
    expressionMotion,
    order,
    labels,
    value = $bindable<BlessPickLine[]>([]),
    onfinish,
    class: className = "",
    ...rest
  }: BlessPickingListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPickingList");
  const text = $derived<BlessPickingListLabels>({
    title: "Picking list",
    scan: "Scan an item",
    progress: (p: number, t: number) => `${p} of ${t} items picked`,
    done: "All items are picked.",
    unknown: (c: string) => `${c} is not on this list.`,
    tooMany: (n: string) => `${n}: all are picked already.`,
    picked: (n: string, p: number, q: number) => `${n}: ${p} of ${q}`,
    add: (n: string) => `One more ${n}`,
    remove: (n: string) => `One less ${n}`,
    ...(pack() as Partial<BlessPickingListLabels>),
    ...labels,
  });

  const ordered = $derived(
    [...value].sort((a, b) => a.location.localeCompare(b.location, undefined, { numeric: true })),
  );
  const total = $derived(value.reduce((n, l) => n + l.quantity, 0));
  const picked = $derived(value.reduce((n, l) => n + Math.min(l.quantity, l.picked ?? 0), 0));
  const complete = $derived(total > 0 && picked >= total);
  let said = $state("");
  let error = $state("");
  let code = $state("");

  function bump(id: string, d: 1 | -1) {
    const l = value.find((x) => x.id === id);
    if (!l) return;
    const p = Math.min(l.quantity, Math.max(0, (l.picked ?? 0) + d));
    const next = value.map((x) => (x.id === id ? { ...x, picked: p } : x));
    value = next;
    said = text.picked(l.name, p, l.quantity);
    if (d === 1 && next.every((x) => (x.picked ?? 0) >= x.quantity)) onfinish?.();
  }
  function scan(c: string) {
    error = "";
    const l = value.find((x) => x.sku.toUpperCase() === c.toUpperCase());
    if (!l) {
      error = text.unknown(c);
      return;
    }
    if ((l.picked ?? 0) >= l.quantity) {
      error = text.tooMany(l.name);
      return;
    }
    bump(l.id, 1);
  }
</script>

<section
  class={["bless-picking", className].filter(Boolean).join(" ")}
  aria-label={order ? `${text.title}: ${order}` : text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-picking__head">
    {#if order}<strong class="bless-picking__order">{order}</strong>{/if}
    <span class="bless-picking__progress" role="status">
      {complete ? text.done : text.progress(picked, total)}
    </span>
  </div>
  <div class="bless-picking__bar" aria-hidden="true">
    <span style={`inline-size: ${total ? (picked / total) * 100 : 0}%`}></span>
  </div>
  <BlessSkuField bind:value={code} kind="sku" label={text.scan} clearOnScan onscan={scan} />
  <p class="bless-picking__error" role="alert">{error}</p>
  <ol class="bless-stagger bless-picking__list" role="list">
    {#each ordered as l (l.id)}
      <li
        class={["bless-picking__line", (l.picked ?? 0) >= l.quantity ? "is-done" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <div class="bless-picking__box">
          <span class="bless-picking__loc">{l.location}</span>
          <span class="bless-picking__item">
            <strong>{l.name}</strong>
            <span class="bless-picking__sku">{l.sku}</span>
          </span>
          <span class="bless-picking__count">
            <button
              type="button"
              aria-label={text.remove(l.name)}
              disabled={!(l.picked ?? 0)}
              onclick={() => bump(l.id, -1)}
            >
              −
            </button>
            <span class="bless-picking__num">
              <span aria-hidden="true">{l.picked ?? 0} / {l.quantity}</span>
              <span class="bless-sr">{text.picked(l.name, l.picked ?? 0, l.quantity)}</span>
            </span>
            <button
              type="button"
              aria-label={text.add(l.name)}
              disabled={(l.picked ?? 0) >= l.quantity}
              onclick={() => bump(l.id, 1)}
            >
              +
            </button>
          </span>
        </div>
      </li>
    {/each}
  </ol>
  <span class="bless-sr" aria-live="polite">{said}</span>
</section>
