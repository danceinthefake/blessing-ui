<script module lang="ts">
  export interface BlessWatermarkProps {
    text: string;
    position?: "top-end" | "top-start" | "bottom-end" | "bottom-start";
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessWatermark.css";

  let {
    text,
    position = "top-end",
    class: className = "",
    ...rest
  }: BlessWatermarkProps = $props();
</script>

<span
  class={["bless-watermark", `bless-watermark--${position}`, className].filter(Boolean).join(" ")}
  aria-hidden="true"
  {...rest}
>{text}</span>
