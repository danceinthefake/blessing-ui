<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessBannerLabels {
    close: string;
  }

  export interface BlessBannerProps {
    color?: "text" | "danger" | "info" | "warning";
    dismissible?: boolean;
    /** a `localStorage` key. A dismissed banner stays gone on the next visit. */
    persist?: string;
    /** names the region */
    label?: string;
    labels?: Partial<BlessBannerLabels>;
    open?: boolean;
    ondismiss?: () => void;
    class?: string;
    children?: Snippet;
    action?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessBanner.css";
  import { readStore, writeStore } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";

  let {
    color = "text",
    dismissible = true,
    persist,
    label = "Announcement",
    labels,
    open = $bindable(true),
    ondismiss,
    class: className = "",
    children,
    action,
    ...rest
  }: BlessBannerProps = $props();

  const pack = useLabelPack("BlessBanner");
  const text = $derived<BlessBannerLabels>({
    close: "Dismiss",
    ...(pack() as Partial<BlessBannerLabels>),
    ...labels,
  });

  // With `persist`, the banner shows after mount: the server cannot know what the visitor dismissed.
  let mounted = $state(false);
  const ready = $derived(!persist || mounted);

  $effect(() => {
    if (persist && readStore(persist) === "1") open = false;
    mounted = true;
  });

  function close() {
    open = false;
    if (persist) writeStore(persist, "1");
    ondismiss?.();
  }
</script>

{#if open && ready}
  <section
    class={["bless-banner", `bless-banner--${color}`, className].filter(Boolean).join(" ")}
    aria-label={label}
    {...rest}
  >
    <div class="bless-banner__body">{@render children?.()}</div>
    {#if action}
      <div class="bless-banner__action">{@render action()}</div>
    {/if}
    {#if dismissible}
      <button type="button" class="bless-banner__close" aria-label={text.close} onclick={close}>
        <BlessIcon name="close" size="sm" />
      </button>
    {/if}
  </section>
{/if}
