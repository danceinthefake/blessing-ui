<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessWatermarkOverlayProps extends BlessExpressionOptions {
    text: string;
    /** tile size in px */
    gap?: number;
    angle?: number;
    fontSize?: number;
    opacity?: number;
    /** any CSS color; the default follows the text color, so it flips with the theme */
    color?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessWatermarkOverlay.css";

  let {
    expression,
    expressionMotion,
    text,
    gap = 180,
    angle = -22,
    fontSize = 16,
    opacity = 0.15,
    color = "currentColor",
    class: className = "",
    children,
    ...rest
  }: BlessWatermarkOverlayProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const esc = (s: string) =>
    s.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]!);

  // The tile is a mask, not a background: an SVG drawn as an image cannot see the page's color,
  // so `currentColor` in it is always black. The layer is filled with `color` through it.
  const svg = $derived(
    `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${gap}" height="${gap}"><text x="50%" y="50%" font-family="Plus Jakarta Sans,Noto Sans JP,sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="2" fill="#000" text-anchor="middle" dominant-baseline="middle" transform="rotate(${angle} ${gap / 2} ${gap / 2})">${esc(text)}</text></svg>`,
    )}`,
  );

  const layerStyle = $derived(`--_tile:url('${svg}');background-color:${color};opacity:${opacity}`);
</script>

<div
  class={["bless-wm-overlay", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
  <div class="bless-wm-overlay__layer" style={layerStyle} aria-hidden="true"></div>
</div>
