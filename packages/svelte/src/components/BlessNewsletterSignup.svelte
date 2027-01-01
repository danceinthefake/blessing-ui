<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessNewsletterSignupLabels {
    label: string;
    button: string;
    done: string;
    invalid: string;
    privacy: string;
    policy: string;
  }

  export interface BlessNewsletterSignupProps extends BlessExpressionOptions {
    status?: "idle" | "loading" | "done";
    error?: string;
    privacyHref?: string;
    email?: string;
    labels?: Partial<BlessNewsletterSignupLabels>;
    class?: string;
    onsubscribe?: (email: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessInput from "./BlessInput.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessNewsletterSignup.css";

  let {
    expression,
    expressionMotion,
    status = "idle",
    error,
    privacyHref,
    email = $bindable(""),
    labels,
    class: className = "",
    onsubscribe,
    ...rest
  }: BlessNewsletterSignupProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessNewsletterSignup");
  const text = $derived<BlessNewsletterSignupLabels>({
    label: "Email address",
    button: "Subscribe",
    done: "Thanks! Check your inbox to confirm.",
    invalid: "Enter an email address such as name@example.com.",
    privacy: "One email a week. Leave at any time.",
    policy: "Privacy policy",
    ...(pack() as Partial<BlessNewsletterSignupLabels>),
    ...labels,
  });

  let local = $state<string | undefined>();

  let form: HTMLFormElement | undefined = $state();
  let confirmation: HTMLParagraphElement | undefined = $state();

  // An asynchronous response can arrive after the reader has moved on.
  $effect.pre(() => {
    const done = status === "done";
    if (!done && !error) return;
    if (!form?.contains(document.activeElement)) return;
    void tick().then(() => {
      const target = done ? confirmation : form?.querySelector("input");
      target?.focus();
    });
  });

  function submit(e: Event) {
    const input = (e.target as HTMLFormElement).querySelector("input");
    if (!input) return;
    if (!input.checkValidity()) {
      local = text.invalid;
      input.focus();
      return;
    }
    local = undefined;
    if (status !== "loading") onsubscribe?.(email.trim());
  }
</script>

<div
  class={["bless-newsletter", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if status === "done"}
    <p bind:this={confirmation} tabindex="-1" class="bless-newsletter__done" role="status">
      {text.done}
    </p>
  {:else}
    <form
      bind:this={form}
      class="bless-newsletter__form"
      novalidate
      onsubmit={(e) => {
        e.preventDefault();
        submit(e);
      }}
    >
      <BlessInput
        bind:value={email}
        class="bless-newsletter__field"
        type="email"
        autocomplete="email"
        required
        aria-label={text.label}
        placeholder={text.label}
        error={local ?? error}
        oninput={() => (local = undefined)}
      />
      <BlessButton type="submit" loading={status === "loading"}>{text.button}</BlessButton>
    </form>
  {/if}
  {#if status !== "done"}
    <p class="bless-newsletter__privacy">
      {text.privacy}
      {#if privacyHref}
        <a class="bless-inline-link" href={privacyHref}>{text.policy}</a>
      {/if}
    </p>
  {/if}
</div>
