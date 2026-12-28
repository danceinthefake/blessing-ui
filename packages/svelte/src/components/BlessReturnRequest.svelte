<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessReturnItem {
    id: string;
    name: string;
    /** how many the buyer bought */
    quantity: number;
    /** the price of one */
    price: number;
    image?: string;
  }

  export interface BlessReturnPayload {
    items: { id: string; quantity: number }[];
    reason: string;
    note: string;
  }

  export interface BlessReturnRequestLabels {
    items: string;
    quantity: (name: string) => string;
    reason: string;
    pick: string;
    note: string;
    refund: string;
    submit: string;
    missing: string;
  }

  export interface BlessReturnRequestProps extends BlessExpressionOptions {
    items: BlessReturnItem[];
    /** the reasons to choose from */
    reasons?: string[];
    currency?: string;
    locale?: string;
    labels?: Partial<BlessReturnRequestLabels>;
    onsubmit?: (payload: BlessReturnPayload) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessReturnRequest.css";

  const DEFAULT_REASONS = [
    "Damaged or broken",
    "Not as described",
    "Wrong item",
    "No longer needed",
  ];

  let {
    expression,
    expressionMotion,
    items,
    reasons = DEFAULT_REASONS,
    currency = "USD",
    locale = "en",
    labels,
    onsubmit,
    class: className = "",
    ...rest
  }: BlessReturnRequestProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReturnRequest");
  const text = $derived<BlessReturnRequestLabels>({
    items: "What do you want to return?",
    quantity: (n: string) => `How many of ${n}`,
    reason: "Reason",
    pick: "Pick a reason",
    note: "Tell us more (optional)",
    refund: "Refund",
    submit: "Request the return",
    missing: "Pick at least one item and a reason.",
    ...(pack() as Partial<BlessReturnRequestLabels>),
    ...labels,
  });

  // how many of each item go back; 0 means the item stays
  let back = $state<Record<string, number>>({});
  let reason = $state("");
  let note = $state("");
  let tried = $state(false);

  const money = $derived(moneyFormat(locale, currency));
  const refund = $derived(items.reduce((n, it) => n + (back[it.id] ?? 0) * it.price, 0));
  const chosen = $derived(
    items
      .filter((it) => (back[it.id] ?? 0) > 0)
      .map((it) => ({ id: it.id, quantity: back[it.id]! })),
  );
  const ok = $derived(chosen.length > 0 && reason !== "");

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    tried = true;
    if (ok) {
      onsubmit?.({ items: chosen, reason, note: note.trim() });
    }
  }
</script>

<form
  class={["bless-return", className].filter(Boolean).join(" ")}
  novalidate
  onsubmit={handleSubmit}
  {...rest}
  {...expressionFrame()}
>
  <fieldset class="bless-return__set">
    <legend class="bless-return__legend">{text.items}</legend>
    {#each items as it (it.id)}
      <div
        class={["bless-return__item", (back[it.id] ?? 0) > 0 ? "is-on" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <label class="bless-return__check">
          <input
            type="checkbox"
            checked={(back[it.id] ?? 0) > 0}
            onchange={(e) => {
              back[it.id] = e.currentTarget.checked ? it.quantity : 0;
            }}
          />
          {#if it.image}
            <img class="bless-return__img" src={it.image} alt="" />
          {/if}
          <span class="bless-return__name">{it.name}</span>
        </label>
        {#if it.quantity > 1 && (back[it.id] ?? 0) > 0}
          <select
            value={back[it.id]}
            class="bless-return__qty"
            aria-label={text.quantity(it.name)}
            onchange={(e) => {
              back[it.id] = Number(e.currentTarget.value);
            }}
          >
            {#each Array.from({ length: it.quantity }, (_, i) => i + 1) as q (q)}
              <option value={q}>{q}</option>
            {/each}
          </select>
        {/if}
        <span class="bless-return__price">
          {money.format(it.price * Math.max(1, back[it.id] ?? 0))}
        </span>
      </div>
    {/each}
  </fieldset>
  <label class="bless-return__field">
    <span class="bless-return__legend">{text.reason}</span>
    <select
      bind:value={reason}
      class="bless-return__input"
      aria-invalid={tried && !reason ? "true" : undefined}
    >
      <option value="" disabled>{text.pick}</option>
      {#each reasons as r (r)}
        <option value={r}>{r}</option>
      {/each}
    </select>
  </label>
  <label class="bless-return__field">
    <span class="bless-return__legend">{text.note}</span>
    <textarea bind:value={note} class="bless-return__input" rows={3}></textarea>
  </label>
  <div class="bless-return__foot">
    <span class="bless-return__refund">
      {text.refund}: <strong>{money.format(refund)}</strong>
    </span>
    <BlessButton type="submit">{text.submit}</BlessButton>
  </div>
  <p class="bless-return__error" role="alert">{tried && !ok ? text.missing : ""}</p>
</form>
