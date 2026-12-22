<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCartLine {
    id: string;
    name: string;
    /** the price of one */
    price: number;
    quantity: number;
    image?: string;
    /** the chosen variant, for example "Black, M" */
    variant?: string;
  }

  export interface BlessCartDrawerLabels {
    title: (count: number) => string;
    empty: string;
    subtotal: string;
    note: string;
    checkout: string;
    remove: (name: string) => string;
    less: (name: string) => string;
    more: (name: string) => string;
    quantity: (name: string) => string;
  }

  export interface BlessCartDrawerProps extends BlessExpressionOptions {
    currency?: string;
    locale?: string;
    /** the most of one line a buyer can take */
    max?: number;
    open?: boolean;
    lines?: BlessCartLine[];
    labels?: Partial<BlessCartDrawerLabels>;
    class?: string;
    oncheckout?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessSheet from "./BlessSheet.svelte";
  import "@blessing-ui/core/styles/components/BlessCartDrawer.css";

  let {
    expression,
    expressionMotion,
    currency = "USD",
    locale = "en",
    max = 99,
    open = $bindable(false),
    lines = $bindable<BlessCartLine[]>([]),
    labels,
    class: className = "bless-cart",
    oncheckout,
    ...rest
  }: BlessCartDrawerProps = $props();

  const pack = useLabelPack("BlessCartDrawer");
  const text = $derived<BlessCartDrawerLabels>({
    title: (n: number) => `Cart (${n})`,
    empty: "Your cart is empty.",
    subtotal: "Subtotal",
    note: "Shipping and taxes are added at checkout.",
    checkout: "Check out",
    remove: (n: string) => `Remove ${n}`,
    less: (n: string) => `One less ${n}`,
    more: (n: string) => `One more ${n}`,
    quantity: (n: string) => `Quantity of ${n}`,
    ...(pack() as Partial<BlessCartDrawerLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const count = $derived(lines.reduce((n, l) => n + l.quantity, 0));
  const subtotal = $derived(lines.reduce((n, l) => n + l.price * l.quantity, 0));

  function setQty(id: string, q: number) {
    lines = lines.map((l) => (l.id === id ? { ...l, quantity: Math.min(max, Math.max(1, q)) } : l));
  }

  function remove(id: string) {
    lines = lines.filter((l) => l.id !== id);
  }
</script>

<BlessSheet
  bind:open
  side="right"
  class={className}
  title={text.title(count)}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#if !lines.length}
    <p class="bless-cart__empty">{text.empty}</p>
  {:else}
    <ul class="bless-cart__lines">
      {#each lines as l (l.id)}
        <li class="bless-cart__line">
          {#if l.image}
            <img class="bless-cart__img" src={l.image} alt="" />
          {/if}
          <div class="bless-cart__info">
            <span class="bless-cart__name">{l.name}</span>
            {#if l.variant}
              <span class="bless-cart__variant">{l.variant}</span>
            {/if}
            <div class="bless-cart__qty">
              <button
                type="button"
                aria-label={text.less(l.name)}
                disabled={l.quantity <= 1}
                onclick={() => setQty(l.id, l.quantity - 1)}
              >
                −
              </button>
              <input
                type="number"
                inputmode="numeric"
                min="1"
                {max}
                value={l.quantity}
                aria-label={text.quantity(l.name)}
                onchange={(e) =>
                  setQty(l.id, (e.currentTarget as HTMLInputElement).valueAsNumber || 1)}
              />
              <button
                type="button"
                aria-label={text.more(l.name)}
                disabled={l.quantity >= max}
                onclick={() => setQty(l.id, l.quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
          <div class="bless-cart__end">
            <span class="bless-cart__sum">{money.format(l.price * l.quantity)}</span>
            <button
              type="button"
              class="bless-cart__remove"
              aria-label={text.remove(l.name)}
              title={text.remove(l.name)}
              onclick={() => remove(l.id)}
            >
              ✕
            </button>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
  {#snippet footer()}
    <div class="bless-cart__foot">
      <div class="bless-cart__total">
        <span>{text.subtotal}</span>
        <strong>{money.format(subtotal)}</strong>
      </div>
      <p class="bless-cart__note">{text.note}</p>
      <BlessButton block disabled={!lines.length} onclick={() => oncheckout?.()}>
        {text.checkout}
      </BlessButton>
    </div>
  {/snippet}
</BlessSheet>
