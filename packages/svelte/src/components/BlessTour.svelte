<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export type { Placement };

  export interface BlessTourStep {
    /** CSS selector of the element to point at; omit for a centred step */
    target?: string;
    title?: string;
    text: string;
    placement?: Placement;
  }

  export interface BlessTourLabels {
    next: string;
    prev: string;
    done: string;
    skip: string;
    step: (number: number) => string;
  }

  export interface BlessTourProps extends BlessExpressionOptions {
    steps: BlessTourStep[];
    open?: boolean;
    step?: number;
    labels?: Partial<BlessTourLabels>;
    /** dim the page and cut a hole around the target */
    spotlight?: boolean;
    class?: string;
    onfinish?: () => void;
    onskip?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { portal } from "../runes/portal";
  import { useFloating } from "../runes/useFloating.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { scrollBehavior } from "../runes/useMedia.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessTour.css";

  let {
    expression,
    expressionMotion,
    steps,
    open = $bindable(false),
    step = $bindable(0),
    labels,
    spotlight = true,
    class: className = "",
    onfinish,
    onskip,
    ...rest
  }: BlessTourProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTour");
  const L = $derived<BlessTourLabels>({
    next: "Next",
    prev: "Back",
    done: "Done",
    skip: "Skip",
    step: (n: number) => `Step ${n}`,
    ...(pack() as Partial<BlessTourLabels>),
    ...labels,
  });

  const cur = $derived(steps[step]);
  const last = $derived(step >= steps.length - 1);

  let mounted = $state(false);
  let anchor = $state<HTMLElement | null>(null);
  let panel = $state<HTMLElement | undefined>();
  let rect = $state<DOMRect | null>(null);

  const floating = useFloating(
    () => anchor,
    () => panel,
    () => open,
    () => ({
      placement: cur?.placement ?? "bottom",
      offset: 12,
    }),
  );

  const holeStyle = $derived(
    rect
      ? `top:${rect.top - 6}px;left:${rect.left - 6}px;width:${rect.width + 12}px;height:${rect.height + 12}px`
      : undefined,
  );

  const panelClasses = $derived(
    ["bless-tour", `bless-tour--${floating.side}`, !anchor ? "bless-tour--centred" : "", className]
      .filter(Boolean)
      .join(" "),
  );

  $effect(() => {
    mounted = true;
  });

  // remember where focus was when the tour started, and give it back when it ends
  let opener: HTMLElement | null = null;
  let wasOpen = false;
  $effect(() => {
    const isOpen = open;
    if (isOpen && !wasOpen) {
      opener =
        typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null;
    } else if (!isOpen && wasOpen) {
      const target = opener;
      tick().then(() => target?.focus?.());
    }
    wasOpen = isOpen;
  });

  $effect(() => {
    const isOpen = open;
    const currentStep = cur;
    void step;
    if (!isOpen || !currentStep || typeof document === "undefined") return;
    const el = currentStep.target ? document.querySelector<HTMLElement>(currentStep.target) : null;
    anchor = el;
    rect = el?.getBoundingClientRect() ?? null;
    el?.scrollIntoView?.({ block: "center", behavior: scrollBehavior() });
    tick().then(() => {
      floating.update();
      rect = el?.getBoundingClientRect() ?? null;
      panel?.focus();
    });
  });

  function close(finished: boolean) {
    open = false;
    if (finished) onfinish?.();
    else onskip?.();
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      close(false);
    }
  }
</script>

{#if mounted && open && cur}
  {#if spotlight}
    <div
      use:portal
      class={["bless-tour__spot", !holeStyle ? "bless-tour__spot--none" : ""]
        .filter(Boolean)
        .join(" ")}
      style={holeStyle}
      aria-hidden="true"
    ></div>
  {/if}
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    use:portal
    bind:this={panel}
    class={panelClasses}
    role="dialog"
    aria-modal="false"
    aria-label={cur.title ?? L.step(step + 1)}
    tabindex="-1"
    style={anchor ? floating.styleText : undefined}
    onkeydown={onKeydown}
    {...rest}
    {...expressionFrame()}
  >
    <span class="bless-tour__count">{step + 1} / {steps.length}</span>
    {#if cur.title}
      <strong class="bless-tour__title">{cur.title}</strong>
    {/if}
    <p class="bless-tour__text">{cur.text}</p>
    <div class="bless-tour__actions">
      <BlessButton size="sm" variant="ghost" onclick={() => close(false)}>{L.skip}</BlessButton>
      <span style="flex: 1"></span>
      <BlessButton
        size="sm"
        variant="outline"
        disabled={step === 0}
        onclick={() => {
          step -= 1;
        }}
      >
        {L.prev}
      </BlessButton>
      <BlessButton
        size="sm"
        onclick={() => {
          if (last) close(true);
          else step += 1;
        }}
      >
        {last ? L.done : L.next}
      </BlessButton>
    </div>
  </div>
{/if}
