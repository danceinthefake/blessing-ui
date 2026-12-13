<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessMockupProps {
    type?: "browser" | "phone" | "window";
    /** address bar text (browser) or title (window) */
    title?: string;
    /** frame colour */
    dark?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessMockup.css";

  let {
    type = "browser",
    title = "",
    dark = false,
    class: className = "",
    children,
    ...rest
  }: BlessMockupProps = $props();
</script>

<div
  class={["bless-mockup", `bless-mockup--${type}`, dark ? "bless-mockup--dark" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
>
  <div class="bless-mockup__chrome" aria-hidden="true">
    {#if type !== "phone"}
      <span class="bless-mockup__dots"><i></i><i></i><i></i></span>
      {#if title}
        <span class="bless-mockup__title">{title}</span>
      {/if}
    {:else}
      <span class="bless-mockup__notch"></span>
    {/if}
  </div>
  <div class="bless-mockup__screen">{@render children?.()}</div>
  {#if type === "phone"}
    <div class="bless-mockup__home" aria-hidden="true"></div>
  {/if}
</div>