import { onMount } from "svelte";
import { luhn, type BlessDeliveryDay } from "blessing-ui";
import type { CheckoutApi } from "./api";
import {
  addressProblem,
  cardProblem,
  discountOf,
  subtotal,
  taxOf,
  type Address,
  type Card,
  type Coupon,
  type Line,
} from "./domain";

export const steps = [{ label: "Address" }, { label: "Delivery" }, { label: "Payment" }];

/** the cart, the three steps, and the order. `today` is YYYY-MM-DD, for the card expiry */
export function useCheckout(api: CheckoutApi, today: string) {
  let lines = $state<Line[]>([]);
  let days = $state<BlessDeliveryDay[]>([]);
  onMount(async () => {
    [lines, days] = await Promise.all([api.cart(), api.deliveryDays()]);
  });

  let address = $state<Address>({ country: "ID" });
  let window = $state<string>();
  let card = $state<Card>({ number: "", expiry: "", cvc: "" });

  let coupon = $state<Coupon>();
  let couponError = $state("");
  let couponLoading = $state(false);
  async function applyCoupon(code: string) {
    couponLoading = true;
    couponError = "";
    try {
      coupon = await api.coupon(code);
    } catch (e) {
      couponError = (e as Error).message;
    } finally {
      couponLoading = false;
    }
  }

  const sub = $derived(subtotal(lines));
  const discount = $derived(discountOf(coupon, sub));
  const shipping = $derived(days.flatMap((d) => d.windows).find((w) => w.id === window)?.fee);
  const tax = $derived(taxOf(sub - discount));
  const total = $derived(sub - discount + (shipping ?? 0) + tax);

  let step = $state(0);
  let problem = $state("");
  let placing = $state(false);
  let orderId = $state("");
  const check = () =>
    [
      () => addressProblem(address),
      () => (window ? "" : "Pick a delivery time."),
      () => cardProblem(card, luhn(card.number.replace(/\D/g, "")), today),
    ][step]();

  /** goes to the next step, or places the order on the last one */
  async function next() {
    problem = check();
    if (problem) return;
    if (step < steps.length - 1) return void step++;
    placing = true;
    try {
      orderId = await api.place({
        lines: lines,
        address: address,
        window: window!,
        card: card,
        coupon: coupon?.code,
      });
    } catch (e) {
      problem = (e as Error).message;
    } finally {
      placing = false;
    }
  }
  function back() {
    problem = "";
    step--;
  }

  return {
    get lines() {
      return lines;
    },
    set lines(v) {
      lines = v;
    },
    get days() {
      return days;
    },
    set days(v) {
      days = v;
    },
    get address() {
      return address;
    },
    set address(v) {
      address = v;
    },
    get window() {
      return window;
    },
    set window(v) {
      window = v;
    },
    get card() {
      return card;
    },
    set card(v) {
      card = v;
    },
    get coupon() {
      return coupon;
    },
    set coupon(v) {
      coupon = v;
    },
    get couponError() {
      return couponError;
    },
    set couponError(v) {
      couponError = v;
    },
    get couponLoading() {
      return couponLoading;
    },
    set couponLoading(v) {
      couponLoading = v;
    },
    applyCoupon,
    get discount() {
      return discount;
    },
    get shipping() {
      return shipping;
    },
    get tax() {
      return tax;
    },
    get total() {
      return total;
    },
    get step() {
      return step;
    },
    set step(v) {
      step = v;
    },
    get problem() {
      return problem;
    },
    set problem(v) {
      problem = v;
    },
    get placing() {
      return placing;
    },
    set placing(v) {
      placing = v;
    },
    get orderId() {
      return orderId;
    },
    set orderId(v) {
      orderId = v;
    },
    next,
    back,
  };
}
