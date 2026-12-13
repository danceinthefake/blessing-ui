<script module lang="ts">
  export interface BlessSkeletonProps {
    width?: string;
    height?: string;
    /** render n text lines instead of one block */
    lines?: number;
    /** an avatar placeholder: square like BlessAvatar, never leaning */
    avatar?: boolean;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessSkeleton.css";

  let {
    width = "100%",
    height = "1em",
    lines,
    avatar = false,
    class: className = "",
    ...rest
  }: BlessSkeletonProps = $props();
</script>

{#if lines}
  <div class={["bless-skeleton-lines", className].filter(Boolean).join(" ")} aria-hidden="true" {...rest}>
    {#each Array.from({ length: lines }, (_, i) => i + 1) as i (i)}
      <span
        class="bless-skeleton"
        style:width={i === lines && lines > 1 ? "60%" : width}
        style:height={height}
      ></span>
    {/each}
  </div>
{:else}
  <span
    class={["bless-skeleton", avatar ? "bless-skeleton--avatar" : "", className].filter(Boolean).join(" ")}
    style:width={width}
    style:height={height}
    aria-hidden="true"
    {...rest}
  ></span>
{/if}