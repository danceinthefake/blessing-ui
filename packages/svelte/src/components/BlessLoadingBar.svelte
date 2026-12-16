<script module lang="ts">
  export interface BlessLoadingBarProps {
    height?: string;
    position?: "top" | "bottom";
    color?: "accent" | "text";
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { loadingBarState, useLoadingBar } from "../runes/useLoadingBar.svelte";
  import "@blessing-ui/core/styles/components/BlessLoadingBar.css";

  let {
    height = "3px",
    position = "top",
    color = "accent",
    label = "Loading",
    class: className = "",
    ...rest
  }: BlessLoadingBarProps = $props();

  useLoadingBar(); // ensures the state exists
</script>

<div
  class={[
    "bless-loadingbar",
    `bless-loadingbar--${position}`,
    `bless-loadingbar--${color}`,
    loadingBarState.active ? "bless-loadingbar--on" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={`--_h:${height};--_p:${loadingBarState.progress}%`}
  role="progressbar"
  aria-valuenow={loadingBarState.active ? Math.round(loadingBarState.progress) : undefined}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-label={label}
  aria-hidden={loadingBarState.active ? undefined : "true"}
  {...rest}
>
  <span class="bless-loadingbar__bar"></span>
</div>
