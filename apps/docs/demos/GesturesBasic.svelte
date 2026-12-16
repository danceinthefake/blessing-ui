<script lang="ts">
  import {
    BlessButton,
    BlessText,
    useLongPress,
    usePan,
    useSwipe,
    useTouchRepeat,
  } from "blessing-ui";

  // pan: drag the plate around — and, never the only way, move it with the arrow keys
  let pan = $state<HTMLElement>();
  let pos = $state({ x: 0, y: 0 });
  let dragging = $state(false);
  let from = { x: 0, y: 0 };
  usePan(
    () => pan,
    ({ dx, dy, phase }) => {
      if (phase === "start") ((from = { ...pos }), (dragging = true));
      if (phase === "move") pos = { x: from.x + dx, y: from.y + dy };
      if (phase === "end" || phase === "cancel") dragging = false;
    },
  );
  const keys: Record<string, [number, number]> = {
    ArrowLeft: [-8, 0],
    ArrowRight: [8, 0],
    ArrowUp: [0, -8],
    ArrowDown: [0, 8],
  };
  function nudge(e: KeyboardEvent) {
    const d = keys[e.key];
    if (!d) return;
    e.preventDefault();
    pos = { x: pos.x + d[0], y: pos.y + d[1] };
  }

  // swipe: fires once on release
  let strip = $state<HTMLElement>();
  const swipe = useSwipe(
    () => strip,
    () => {},
    { threshold: 40, axis: "x" },
  );

  // long press: hold 500ms without moving
  let hold = $state<HTMLElement>();
  let held = $state(0);
  const longPress = useLongPress(
    () => hold,
    () => held++,
    { ms: 500 },
  );

  // touch repeat: ± steppers
  let plus = $state<HTMLElement>();
  let minus = $state<HTMLElement>();
  let count = $state(0);
  useTouchRepeat(
    () => plus,
    () => count++,
  );
  useTouchRepeat(
    () => minus,
    () => count--,
  );
</script>

<div class="g">
  <div class="g__row">
    <div class="g__pad">
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (keyboard users need to focus this region) -->
      <div
        bind:this={pan}
        class="g__plate bless-lean"
        class:g__plate--dragging={dragging}
        style:translate={`${pos.x}px ${pos.y}px`}
        tabindex="0"
        role="img"
        aria-label="Draggable plate — arrow keys move it"
        onkeydown={nudge}
      >
        <span>drag</span>
      </div>
    </div>
    <BlessText size="xs" muted>usePan — {Math.round(pos.x)}, {Math.round(pos.y)}</BlessText>
  </div>
  <div class="g__row">
    <div bind:this={strip} class="g__strip">swipe ← →</div>
    <BlessText size="xs" muted>useSwipe — {swipe.direction ?? "…"}</BlessText>
  </div>
  <div class="g__row">
    <!-- bind:this on a Bless component gives the instance; the runes want an element -->
    <span bind:this={hold} class="g__wrap">
      <BlessButton>{longPress.pressing ? "holding…" : "hold me"}</BlessButton>
    </span>
    <BlessText size="xs" muted>useLongPress — {held}×</BlessText>
  </div>
  <div class="g__row">
    <div class="row" style="gap: 4px">
      <span bind:this={minus} class="g__wrap">
        <BlessButton size="sm" variant="outline" aria-label="Decrease">−</BlessButton>
      </span>
      <BlessText weight="bold" style="min-width: 2.5em; text-align: center">{count}</BlessText>
      <span bind:this={plus} class="g__wrap">
        <BlessButton size="sm" variant="outline" aria-label="Increase">+</BlessButton>
      </span>
    </div>
    <BlessText size="xs" muted>useTouchRepeat — hold a button</BlessText>
  </div>
</div>

<style>
  .g {
    display: grid;
    gap: 16px;
  }
  .g__row {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }
  .g__pad {
    width: 200px;
    height: 80px;
    background: var(--bless-color-surface);
    overflow: hidden;
  }
  .g__plate {
    width: 64px;
    height: 32px;
    display: grid;
    place-items: center;
    margin: 24px 0 0 24px;
    background: var(--bless-color-text);
    color: var(--bless-color-on-text);
    font-size: var(--bless-text-xs);
    font-weight: var(--bless-font-weight-bold);
    transform: skewX(var(--bless-skew)); /* upright at rest; .bless-lean leans it on attention */
    touch-action: none; /* we take both axes */
    cursor: grab;
    user-select: none;
  }
  .g__plate > span {
    transform: skewX(var(--bless-skew-counter));
  }
  /* colour means chosen: the plate takes the accent only while held */
  .g__plate--dragging {
    --bless-skew: var(--bless-lean);
    --bless-skew-counter: calc(-1 * var(--bless-lean));
    background: var(--bless-color-accent);
    color: var(--bless-color-on-accent);
    cursor: grabbing;
  }
  .g__plate:focus-visible {
    outline: 2px solid var(--bless-color-accent);
    outline-offset: 2px;
  }
  .g__wrap {
    display: inline-flex;
    touch-action: none;
    user-select: none;
  }
  .g__strip {
    width: 200px;
    padding: 12px;
    text-align: center;
    background: var(--bless-color-surface);
    font-size: var(--bless-text-sm);
    touch-action: pan-y; /* horizontal swipe; the page keeps vertical scroll */
    user-select: none;
  }
</style>
