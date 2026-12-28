<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessQrCodeProps extends BlessExpressionOptions {
    /** boolean module grid, e.g. `encode(text).data` from uqr */
    matrix: boolean[][];
    /** what the code encodes — used for the accessible label */
    value?: string;
    size?: number;
    /** quiet zone in modules */
    border?: number;
    /** module colour — dark on light scans best, so this ignores the theme by default */
    color?: string;
    background?: string;
    /** skewed ink plate behind the tile */
    frame?: boolean;
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessQrCode.css";

  let {
    expression,
    expressionMotion,
    matrix,
    value,
    size = 160,
    border = 2,
    color = "#1a1b1d",
    background = "#fff",
    frame = false,
    label,
    class: className = "",
    ...rest
  }: BlessQrCodeProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const n = $derived(matrix.length);
  const path = $derived.by(() => {
    let d = "";
    matrix.forEach((row, y) => {
      row.forEach((on, x) => {
        if (on) d += `M${x + border} ${y + border}h1v1h-1z`;
      });
    });
    return d;
  });
  const view = $derived(n + border * 2);
</script>

<span
  class={["bless-qr", frame ? "bless-qr--frame" : "", className].filter(Boolean).join(" ")}
  style:--_s={`${size}px`}
  {...rest}
  {...expressionFrame()}
>
  <svg
    class="bless-qr__svg"
    viewBox={`0 0 ${view} ${view}`}
    width={size}
    height={size}
    shape-rendering="crispEdges"
    role="img"
    aria-label={label ?? (value ? `QR code: ${value}` : "QR code")}
  >
    <rect width="100%" height="100%" fill={background} />
    <path d={path} fill={color} />
  </svg>
</span>
