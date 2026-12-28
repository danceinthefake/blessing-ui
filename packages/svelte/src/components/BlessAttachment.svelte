<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessAttachmentLabels {
    remove: string;
    error: string;
  }

  export interface BlessAttachmentProps extends BlessExpressionOptions {
    name: string;
    /** size / type line */
    description?: string;
    /** image preview */
    src?: string;
    /** renders <a> when set */
    href?: string;
    state?: "idle" | "uploading" | "error";
    /** 0–100 while uploading; omit for indeterminate */
    progress?: number;
    size?: "sm" | "md";
    removable?: boolean;
    labels?: Partial<BlessAttachmentLabels>;
    class?: string;
    onremove?: () => void;
    media?: Snippet;
    descriptionSlot?: Snippet;
    actions?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessProgress from "./BlessProgress.svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/components/BlessAttachment.css";

  let {
    expression,
    expressionMotion,
    name,
    description,
    src,
    href,
    state = "idle",
    progress,
    size = "md",
    removable = false,
    labels,
    class: className = "",
    onremove,
    media,
    descriptionSlot,
    actions,
    ...rest
  }: BlessAttachmentProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAttachment");
  const text = $derived<BlessAttachmentLabels>({
    remove: "Remove",
    error: "Upload failed",
    ...(pack() as Partial<BlessAttachmentLabels>),
    ...labels,
  });

  const ext = $derived(name.split(".").pop()?.slice(0, 4).toUpperCase() ?? "");
</script>

<div
  class={[
    "bless-attachment",
    `bless-attachment--${size}`,
    `bless-attachment--${state}`,
    href ? "bless-attachment--link" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  aria-busy={state === "uploading" || undefined}
  {...rest}
  {...expressionFrame()}
>
  <span class="bless-attachment__media">
    {#if media}
      {@render media()}
    {:else if src}
      <img {src} alt="" class="bless-attachment__img" />
    {:else}
      <span class="bless-attachment__ext">{ext}</span>
    {/if}
    {#if state === "uploading" && progress == null}
      <BlessSpinner size="sm" class="bless-attachment__spinner" label="" />
    {/if}
  </span>
  <span class="bless-attachment__body">
    {#if href}
      <a {href} class="bless-attachment__name bless-attachment__link">{name}</a>
    {:else}
      <span class="bless-attachment__name">{name}</span>
    {/if}
    {#if description || state === "error"}
      <span class="bless-attachment__desc">
        {#if descriptionSlot}
          {@render descriptionSlot()}
        {:else}
          {state === "error" ? text.error : description}
        {/if}
      </span>
    {/if}
    {#if state === "uploading" && progress != null}
      <BlessProgress value={progress} size="sm" class="bless-attachment__progress" />
    {/if}
  </span>
  {#if actions || removable}
    <span class="bless-attachment__actions">
      {@render actions?.()}
      {#if removable}
        <button
          type="button"
          class="bless-attachment__remove"
          aria-label={`${text.remove} ${name}`}
          onclick={() => onremove?.()}
        >
          <span aria-hidden="true">×</span>
        </button>
      {/if}
    </span>
  {/if}
</div>
