import { onMount, untrack } from "svelte";
import type { ProductApi, Related } from "./api";
import { missing, skuOf, soldOut, starCounts, type Product, type Selection } from "./domain";

/** the product, the choice of variant and quantity, and Add to cart */
export function useProduct(api: ProductApi, id: string) {
  let product = $state<Product>();
  let related = $state<Related[]>([]);
  let selection = $state<Selection>({});
  onMount(async () => {
    [product, related] = await Promise.all([api.product(id), api.related(id)]);
    selection = { color: product.options[0].values[0].value };
  });

  // the options with sold-out flags for the choices made so far, as BlessVariantPicker wants them
  const options = $derived(
    (product?.options ?? []).map((o) => ({
      ...o,
      values: o.values.map((v) => ({
        ...v,
        soldOut: soldOut(product!, selection, o.key, v.value),
      })),
    })),
  );
  // a new color can sell out the chosen size: drop the size, so the shopper picks again
  let watching = false;
  $effect(() => {
    void selection.color;
    if (!watching) return void (watching = true);
    untrack(() => {
      const { size, ...rest } = selection;
      if (size && soldOut(product!, rest, "size", size)) selection = rest;
    });
  });
  const photos = $derived(product?.photos[selection.color] ?? []);
  const counts = $derived(starCounts(product?.reviews ?? []));
  let stars = $state<number>();
  const reviews = $derived((product?.reviews ?? []).filter((r) => !stars || r.stars === stars));

  let quantity = $state(1);
  let problem = $state("");
  let adding = $state(false);
  /** resolves true when the item is in the cart */
  async function add() {
    const p = product!;
    problem = missing(p, selection);
    if (problem) return false;
    adding = true;
    try {
      await api.addToCart(skuOf(p, selection), quantity);
      return true;
    } catch (e) {
      problem = (e as Error).message;
      return false;
    } finally {
      adding = false;
    }
  }

  return {
    get product() {
      return product;
    },
    set product(v) {
      product = v;
    },
    get related() {
      return related;
    },
    set related(v) {
      related = v;
    },
    get selection() {
      return selection;
    },
    set selection(v) {
      selection = v;
    },
    get options() {
      return options;
    },
    get photos() {
      return photos;
    },
    get counts() {
      return counts;
    },
    get stars() {
      return stars;
    },
    set stars(v) {
      stars = v;
    },
    get reviews() {
      return reviews;
    },
    get quantity() {
      return quantity;
    },
    set quantity(v) {
      quantity = v;
    },
    get problem() {
      return problem;
    },
    set problem(v) {
      problem = v;
    },
    get adding() {
      return adding;
    },
    set adding(v) {
      adding = v;
    },
    add,
  };
}
