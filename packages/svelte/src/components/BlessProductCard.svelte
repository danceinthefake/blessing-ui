<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessProductCardLabels {
    add: string;
    soldOut: string;
    rated: (value: string, count: number) => string;
  }

  export interface BlessProductCardProps extends BlessExpressionOptions {
    name: string;
    href?: string;
    image?: string;
    imageAlt?: string;
    price: number;
    was?: number;
    currency?: string;
    locale?: string;
    rating?: number;
    reviews?: number;
    badge?: string;
    soldOut?: boolean;
    labels?: Partial<BlessProductCardLabels>;
    onadd?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessPrice from "./BlessPrice.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessProductCard.css";

  let {
    expression,
    expressionMotion,
    name,
    href,
    image,
    imageAlt = "",
    price,
    was,
    currency = "USD",
    locale = "en",
    rating,
    reviews,
    badge,
    soldOut = false,
    labels,
    onadd,
    class: className = "",
    ...rest
  }: BlessProductCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessProductCard");
  const text = $derived<BlessProductCardLabels>({
    add: "Add to cart",
    soldOut: "Sold out",
    rated: (v: string, n: number) => `Rated ${v} out of 5, ${n} reviews`,
    ...(pack() as Partial<BlessProductCardLabels>),
    ...labels,
  });

  const stars = $derived(
    rating === undefined
      ? ""
      : new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(rating),
  );
</script>

<article
  class={["bless-product", soldOut ? "is-sold-out" : "", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-product__media">
    {#if image}<img class="bless-product__img" src={image} alt={imageAlt} loading="lazy" />{/if}
    {#if badge || soldOut}<span class="bless-product__badge">
        {soldOut ? text.soldOut : badge}
      </span>{/if}
  </div>
  <div class="bless-product__body">
    <h3 class="bless-product__name">
      {#if href}<a class="bless-reference bless-card-link" {href}>{name}</a>{:else}{name}{/if}
    </h3>
    {#if rating !== undefined}
      <p class="bless-product__rating">
        <span aria-hidden="true">
          ★ {stars}{#if reviews !== undefined}{" "}({reviews}){/if}
        </span>
        <span class="bless-sr">{text.rated(stars, reviews ?? 0)}</span>
      </p>
    {/if}
    <BlessPrice amount={price} {was} {currency} {locale} />
    <BlessButton class="bless-product__add" size="sm" disabled={soldOut} onclick={() => onadd?.()}>
      {soldOut ? text.soldOut : text.add}<span class="bless-sr">: {name}</span>
    </BlessButton>
  </div>
</article>
