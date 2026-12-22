<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessConnectionStatusLabels {
    online: string;
    back: string;
    connecting: string;
    offline: string;
  }

  export interface BlessConnectionStatusProps extends BlessExpressionOptions {
    /** your socket's state; the browser's own offline state wins over it */
    state?: "online" | "connecting" | "offline";
    /** show the online state too, not only a problem and the recovery */
    always?: boolean;
    labels?: Partial<BlessConnectionStatusLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessConnectionStatus.css";

  let {
    expression,
    expressionMotion,
    state: connectionState,
    always = false,
    labels,
    class: className = "",
    ...rest
  }: BlessConnectionStatusProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessConnectionStatus");
  const text = $derived<BlessConnectionStatusLabels>({
    online: "Online",
    back: "Back online",
    connecting: "Reconnecting…",
    offline: "You are offline",
    ...(pack() as Partial<BlessConnectionStatusLabels>),
    ...labels,
  });

  // online until the browser says otherwise: the server cannot know, and the first render must agree
  let browser = $state(true);

  $effect(() => {
    if (typeof window === "undefined") return;
    const sync = () => {
      browser = navigator.onLine;
    };
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  });

  const now = $derived<"online" | "connecting" | "offline">(
    browser ? (connectionState ?? "online") : "offline",
  );

  // after a problem, "Back online" shows for a moment, then the line goes quiet again
  let back = $state(false);
  let prevNow: "online" | "connecting" | "offline" | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    const current = now;
    if (prevNow !== undefined && prevNow !== current) {
      clearTimeout(timer);
      back = current === "online" && prevNow !== "online";
      if (back) {
        timer = setTimeout(() => {
          back = false;
        }, 4000);
      }
    }
    prevNow = current;
  });

  $effect(() => () => clearTimeout(timer));

  const line = $derived(
    now !== "online" ? text[now] : back ? text.back : always ? text.online : "",
  );
</script>

<div
  class={["bless-conn", `bless-conn--${now}`, className].filter(Boolean).join(" ")}
  role="status"
  {...rest}
  {...expressionFrame()}
>
  {#if line}
    <span class="bless-conn__dot" aria-hidden="true"></span>
    <span>{line}</span>
  {/if}
</div>
