<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  /** A key with only its start and its last four letters, for example `sk_demo_••••••••3f9a`. */
  export function maskKey(key: string): string {
    const head = key.match(/^[a-z]+_(?:[a-z]+_)?/i)?.[0] ?? "";
    if (key.length <= head.length + 4) return "•".repeat(Math.max(8, key.length));
    return `${head}${"•".repeat(8)}${key.slice(-4)}`;
  }

  export interface BlessApiKeyFieldLabels {
    show: string;
    hide: string;
    copy: string;
    copied: string;
    regenerate: string;
    confirm: string;
    confirmLabel: string;
    cancel: string;
    created: (when: string) => string;
    lastUsed: (when: string) => string;
  }

  export interface BlessApiKeyFieldProps extends BlessExpressionOptions {
    /** the secret key */
    value: string;
    /** the name of the key, for example "Upload script" */
    name?: string;
    /** when the key was made, as text */
    created?: string;
    /** when the key was last used, as text */
    lastUsed?: string;
    /** show the button that makes a new key; false hides it */
    regenerable?: boolean;
    labels?: Partial<BlessApiKeyFieldLabels>;
    class?: string;
    onregenerate?: () => void;
    oncopy?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { copyText } from "@blessing-ui/core/utils/copyText";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessConfirmPopup from "./BlessConfirmPopup.svelte";
  import "@blessing-ui/core/styles/components/BlessApiKeyField.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    value,
    name,
    created,
    lastUsed,
    regenerable = true,
    labels,
    class: className = "",
    onregenerate,
    oncopy,
    ...rest
  }: BlessApiKeyFieldProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessApiKeyField");
  const text = $derived<BlessApiKeyFieldLabels>({
    show: "Show the key",
    hide: "Hide the key",
    copy: "Copy",
    copied: "Copied",
    regenerate: "Make a new key",
    confirm: "The old key stops working at once. Apps that use it must get the new key.",
    confirmLabel: "Make a new key",
    cancel: "Cancel",
    created: (w: string) => `Made ${w}`,
    lastUsed: (w: string) => `Last used ${w}`,
    ...(pack() as Partial<BlessApiKeyFieldLabels>),
    ...labels,
  });

  let shown = $state(false);
  let copied = $state(false);
  let status = $state("");
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    await copyText(value);
    oncopy?.();
    copied = true;
    status = text.copied;
    clearTimeout(timer);
    timer = setTimeout(() => {
      copied = false;
      status = "";
    }, 2000);
  }

  $effect(() => () => clearTimeout(timer));
</script>

<div class={["bless-apikey", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if name}
    <p class="bless-apikey__name">{name}</p>
  {/if}
  <div class="bless-apikey__row">
    <code class={["bless-apikey__value", shown ? "is-shown" : ""].filter(Boolean).join(" ")}>
      {#if shown}
        {value}
      {:else}
        <span aria-hidden="true">{maskKey(value)}</span>
        <span class="bless-sr">{maskKey(value).replace(/•+/, " … ")}</span>
      {/if}
    </code>
    <BlessButton
      variant="ghost"
      size="sm"
      aria-pressed={shown}
      aria-label={text.show}
      title={shown ? text.hide : text.show}
      onclick={() => (shown = !shown)}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" />
        <circle cx="8" cy="8" r="2" />
        {#if shown}
          <path d="M2.5 2.5l11 11" />
        {/if}
      </svg>
    </BlessButton>
    <BlessButton variant="outline" size="sm" onclick={copy}>
      {copied ? text.copied : text.copy}
    </BlessButton>
    {#if regenerable}
      <BlessConfirmPopup
        message={text.confirm}
        labels={{ confirm: text.confirmLabel, cancel: text.cancel }}
        color="danger"
        onconfirm={() => onregenerate?.()}
      >
        {#snippet trigger()}
          <BlessButton variant="ghost" size="sm" color="danger">{text.regenerate}</BlessButton>
        {/snippet}
      </BlessConfirmPopup>
    {/if}
  </div>
  {#if created || lastUsed}
    <p class="bless-apikey__meta">
      {[created && text.created(created), lastUsed && text.lastUsed(lastUsed)]
        .filter(Boolean)
        .join(" · ")}
    </p>
  {/if}
  <span class="bless-sr" role="status">{status}</span>
</div>
