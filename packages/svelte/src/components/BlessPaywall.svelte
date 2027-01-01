<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPaywallPlan {
    id: string;
    name: string;
    /** the price as text, for example "Rp 49.000 / month" */
    price: string;
    /** a short line, for example "Save 20%" */
    note?: string;
  }

  export interface BlessPaywallLabels {
    title: string;
    body: string;
    subscribe: string;
    signIn: string;
    plans: string;
  }

  export interface BlessPaywallProps extends BlessExpressionOptions {
    plans: BlessPaywallPlan[];
    /** the id of the plan that is picked at first */
    pick?: string;
    /** the sign-in page, for readers who already pay */
    signInHref?: string;
    labels?: Partial<BlessPaywallLabels>;
    onsubscribe?: (planId: string) => void;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessPaywall.css";

  let {
    expression,
    expressionMotion,
    plans,
    pick,
    signInHref,
    labels,
    onsubscribe,
    children,
    class: className = "",
    ...rest
  }: BlessPaywallProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPaywall");
  const text = $derived<BlessPaywallLabels>({
    title: "Read the rest of this article",
    body: "Subscribe to read every article, with no limit.",
    subscribe: "Subscribe",
    signIn: "Already a subscriber? Sign in",
    plans: "Plans",
    ...(pack() as Partial<BlessPaywallLabels>),
    ...labels,
  });

  const uid = $props.id();
  let picked = $state<string | undefined>(undefined);
  const firstPlan = $derived(plans.some((p) => p.id === pick) ? pick! : (plans[0]?.id ?? ""));
  // plans that load late, or change, keep a plan that is in the list
  const chosen = $derived(
    picked !== undefined && plans.some((p) => p.id === picked) ? picked : firstPlan,
  );

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (chosen) onsubscribe?.(chosen);
  }
</script>

<div
  class={["bless-paywall", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if children}
    <div class="bless-paywall__preview">
      {@render children()}
    </div>
  {/if}
  <section class="bless-paywall__box" aria-labelledby={`${uid}-title`}>
    <h3 id={`${uid}-title`} class="bless-paywall__title">{text.title}</h3>
    <p class="bless-paywall__body">{text.body}</p>
    <form class="bless-paywall__form" onsubmit={handleSubmit}>
      <fieldset class="bless-paywall__plans">
        <legend class="bless-sr">{text.plans}</legend>
        {#each plans as p (p.id)}
          <label class="bless-paywall__plan">
            <input
              type="radio"
              name={`${uid}-plan`}
              value={p.id}
              checked={chosen === p.id}
              onchange={() => {
                picked = p.id;
              }}
            />
            <span class="bless-paywall__name">{p.name}</span>
            <span class="bless-paywall__price">{p.price}</span>
            {#if p.note}
              <span class="bless-paywall__note">{p.note}</span>
            {/if}
          </label>
        {/each}
      </fieldset>
      <BlessButton type="submit" block>{text.subscribe}</BlessButton>
    </form>
    {#if signInHref}
      <a class="bless-reference bless-paywall__signin" href={signInHref}>{text.signIn}</a>
    {/if}
  </section>
</div>
