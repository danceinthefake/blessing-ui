<script module lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  export interface BlessDashProps extends HTMLAttributes<HTMLSpanElement> {
    color?: "text" | "muted" | "accent";
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessDash.css";

  let { color = "text", class: className = "", ...rest }: BlessDashProps = $props();
</script>

<span
  class={["bless-dash", `bless-dash--${color}`, className].filter(Boolean).join(" ")}
  {...rest}
>{" "}</span>
