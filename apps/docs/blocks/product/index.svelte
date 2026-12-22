<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessBreadcrumb,
    BlessButton,
    BlessDescriptions,
    BlessInputNumber,
    BlessLightbox,
    BlessPrice,
    BlessProductCard,
    BlessRating,
    BlessReviewSummary,
    BlessTabs,
    BlessText,
    BlessVariantPicker,
    BlessWishlistButton,
    useToast,
  } from "blessing-ui";
  import { mockProductApi } from "./api";
  import { useProduct } from "./useProduct.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const productApi = useProduct(mockProductApi, "tee");
  const crumbs = [
    { label: "Shop", href: "#" },
    { label: "Clothing", href: "#" },
    { label: "Blessing tee" },
  ];
  const tabs = [
    { value: "description", label: "Description" },
    { value: "details", label: "Details" },
    { value: "reviews", label: "Reviews" },
  ];
  let tab = $state("description");
  let shown = $state(0);
  let open = $state(-1);
  let saved = $state(false);
  const average = $derived.by(() => {
    const r = productApi.product?.reviews ?? [];
    return r.length ? r.reduce((n, x) => n + x.stars, 0) / r.length : 0;
  });
  let watching = false;
  $effect(() => {
    void productApi.selection.color;
    if (!watching) return void (watching = true);
    shown = 0;
  });

  const toastApi = useToast();
  async function onAdd() {
    if (await productApi.add())
      toastApi.toast({
        title: "Added to cart",
        description: `${productApi.quantity} × ${productApi.product!.name}, ${productApi.options
          .map((o) => o.values.find((v) => v.value === productApi.selection[o.key])?.label)
          .join(", ")}`,
        color: "success",
      });
  }
</script>

{#if productApi.product}
  <article class="product">
    <BlessBreadcrumb items={crumbs} />
    <div class="product__top">
      <div class="product__photos">
        <button
          type="button"
          class="product__main"
          aria-label={`Open photo ${shown + 1} of ${productApi.photos.length}`}
          onclick={() => {
            open = shown;
          }}
        >
          <img
            src={productApi.photos[shown]}
            alt={`${productApi.product.name}, photo ${shown + 1}`}
            width="600"
            height="600"
          />
        </button>
        <ul role="list" class="product__thumbs">
          {#each productApi.photos as src, i (src)}
            <li>
              <button
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === shown}
                onclick={() => {
                  shown = i;
                }}
              >
                <img {src} alt="" width="80" height="80" />
              </button>
            </li>
          {/each}
        </ul>
        <BlessLightbox
          bind:index={open}
          items={productApi.photos.map((src, i) => ({
            src,
            alt: `${productApi.product!.name}, photo ${i + 1}`,
          }))}
          loop
        />
      </div>
      <div class="product__buy">
        <BlessText as="h1" size="xl" weight="light">{productApi.product.name}</BlessText>
        <a
          href="#reviews"
          class="product__rating"
          onclick={() => {
            tab = "reviews";
          }}
        >
          <BlessRating
            value={average}
            readonly
            size="sm"
            label={`Rated ${average.toFixed(1)} of 5`}
          /><BlessText size="sm" muted>{productApi.product.reviews.length} reviews</BlessText>
        </a>
        <BlessPrice
          amount={productApi.product.price}
          was={productApi.product.was}
          currency="IDR"
          locale="en-ID"
          size="lg"
        />
        <BlessVariantPicker bind:value={productApi.selection} options={productApi.options} />
        <div class="product__cart">
          <BlessInputNumber
            bind:value={productApi.quantity}
            min={1}
            max={9}
            buttons
            label="Quantity"
            class="product__qty"
          />
          <BlessButton loading={productApi.adding} class="product__add" onclick={onAdd}>
            Add to cart
          </BlessButton>
          <BlessWishlistButton bind:value={saved} name={productApi.product.name} />
        </div>
        {#if productApi.problem}
          <BlessAlert color="danger">{productApi.problem}</BlessAlert>
        {/if}
        <BlessText as="p" size="sm" muted>
          Free delivery in Java over Rp300,000. Returns within 30 days.
        </BlessText>
      </div>
    </div>
    <BlessTabs
      id="reviews"
      bind:value={tab}
      {tabs}
      label="About this product"
      class="product__tabs"
    >
      {#snippet children({ tab: t })}
        {#if t.value === "description"}
          <BlessText as="p">{productApi.product?.description}</BlessText>
        {:else if t.value === "details"}
          <BlessDescriptions items={productApi.product?.details ?? []} columns={1} />
        {:else}
          <div class="product__reviews">
            <BlessReviewSummary
              bind:filter={productApi.stars}
              counts={productApi.counts}
              filterable
              locale="en-ID"
            />
            <ul role="list" class="product__review-list">
              {#each productApi.reviews as r (r.id)}
                <li>
                  <BlessRating
                    value={r.stars}
                    readonly
                    size="sm"
                    label={`${r.stars} of 5`}
                  /><BlessText as="p" size="sm" weight="bold">
                    {r.name}
                    <BlessText size="xs" muted>· {r.date}</BlessText>
                  </BlessText><BlessText as="p" size="sm">{r.text}</BlessText>
                </li>
              {/each}
              {#if !productApi.reviews.length}
                <li>
                  <BlessText size="sm" muted>
                    No reviews with {productApi.stars} stars yet.
                  </BlessText>
                </li>
              {/if}
            </ul>
          </div>
        {/if}
      {/snippet}
    </BlessTabs>
    <section aria-labelledby="product-related">
      <BlessText id="product-related" as="h2" weight="bold">You may also like</BlessText>
      <ul role="list" class="product__related">
        {#each productApi.related as r (r.id)}
          <li>
            <BlessProductCard
              name={r.name}
              href="#"
              image={r.image}
              price={r.price}
              was={r.was}
              currency="IDR"
              locale="en-ID"
              rating={r.rating}
              reviews={r.reviews}
              onadd={() =>
                toastApi.toast({ title: "Added to cart", description: r.name, color: "success" })}
            />
          </li>
        {/each}
      </ul>
    </section>
  </article>
{/if}

<style>
  .product {
    display: grid;
    gap: var(--bless-space-8);
    padding: var(--bless-space-6);
  }
  .product__top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--bless-space-8);
  }
  .product__photos {
    display: grid;
    gap: var(--bless-space-3);
    align-content: start;
  }
  .product__main,
  .product__thumbs button {
    display: block;
    overflow: hidden;
    padding: 0;
    border: 0;
    border-radius: var(--bless-radius);
    background: var(--bless-color-surface);
    box-shadow: var(--bless-shadow-art);
    cursor: zoom-in;
  }
  .product__main img {
    display: block;
    width: 100%;
    height: auto;
  }
  .product__thumbs {
    display: flex;
    gap: var(--bless-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .product__thumbs button {
    border-radius: var(--bless-radius-plate);
    box-shadow: var(--bless-shadow-sm);
    cursor: pointer;
  }
  .product__thumbs img {
    display: block;
    width: 64px;
    height: 64px;
  }
  .product__thumbs button[aria-pressed="true"] {
    border-color: var(--bless-color-text);
    outline: 1px solid var(--bless-color-text);
  }
  .product__buy {
    display: grid;
    gap: var(--bless-space-4);
    align-content: start;
  }
  .product__rating {
    display: inline-flex;
    align-items: center;
    gap: var(--bless-space-2);
    justify-self: start;
    color: inherit;
    text-decoration: none;
  }
  .product__cart {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--bless-space-2);
  }
  :global(.product__add) {
    flex: 1;
  }
  .product__reviews {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: var(--bless-space-6);
  }
  .product__review-list {
    display: grid;
    gap: var(--bless-space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .product__related {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--bless-space-4);
    margin: var(--bless-space-4) 0 0;
    padding: 0;
    list-style: none;
  }
  @media (max-width: 760px) {
    .product {
      padding-inline: var(--bless-space-4);
    }
    .product__top,
    .product__reviews {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
