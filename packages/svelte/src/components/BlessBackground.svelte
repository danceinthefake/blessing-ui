<script module lang="ts">
  export interface BlessBackgroundProps {
    /** tile image; omit for a built-in hairline pattern */
    src?: string;
    /** vertical tile offset (number = px) */
    offset?: number | string;
    /** fixed = viewport (use at page level); absolute = fills positioned parent */
    mode?: "fixed" | "absolute";
    opacity?: number;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessBackground.css";

  let {
    src,
    offset = 0,
    mode = "absolute",
    opacity = 1,
    class: className = "",
    style = "",
    ...rest
  }: BlessBackgroundProps = $props();

  const mergedStyle = $derived.by(() => {
    const parts: string[] = [];
    if (src) parts.push(`background-image:url(${JSON.stringify(src)})`);
    parts.push(
      `background-position:center ${typeof offset === "number" ? `${offset}px` : offset}`,
    );
    parts.push(`opacity:${opacity}`);
    if (style) parts.push(style);
    return parts.join(";");
  });
</script>

<div
  class={[
    "bless-background",
    `bless-background--${mode}`,
    !src ? "bless-background--pattern" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={mergedStyle}
  aria-hidden="true"
  {...rest}
></div>
