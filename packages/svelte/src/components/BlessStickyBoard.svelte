<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessStickyNote {
    id: string;
    text: string;
    /** the place of the top left corner on the board, in pixels */
    x: number;
    y: number;
    color?: "yellow" | "pink" | "blue" | "green";
  }

  export interface BlessStickyBoardLabels {
    board: string;
    add: string;
    note: (n: number) => string;
    move: string;
    color: string;
    remove: string;
  }

  export interface BlessStickyBoardProps extends BlessExpressionOptions {
    /** the height of the board in pixels */
    height?: number;
    labels?: Partial<BlessStickyBoardLabels>;
    value?: BlessStickyNote[];
    onchange?: (notes: BlessStickyNote[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessStickyBoard.css";

  let {
    expression,
    expressionMotion,
    height = 360,
    labels,
    value = $bindable<BlessStickyNote[]>([]),
    onchange,
    class: className = "",
    ...rest
  }: BlessStickyBoardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessStickyBoard");
  const text = $derived<BlessStickyBoardLabels>({
    board: "Board",
    add: "Add a note",
    note: (n: number) => `Note ${n}`,
    move: "Move: drag, or use the arrow keys",
    color: "Change the color",
    remove: "Delete the note",
    ...(pack() as Partial<BlessStickyBoardLabels>),
    ...labels,
  });

  const COLORS = ["yellow", "pink", "blue", "green"] as const;
  const W = 160;
  const H = 140;

  let board = $state<HTMLElement | undefined>();
  let adder = $state<HTMLElement | undefined>();
  let seq = 0;
  let drag: { id: string; dx: number; dy: number } | undefined;

  // a board with no width yet (not laid out) does not limit the right side
  const boardWidth = () => board?.clientWidth || Infinity;

  function clamp(x: number, y: number) {
    return {
      x: Math.round(Math.min(Math.max(0, x), Math.max(0, boardWidth() - W))),
      y: Math.round(Math.min(Math.max(0, y), Math.max(0, height - H))),
    };
  }

  function updateNotes(next: BlessStickyNote[]) {
    value = next;
    onchange?.(next);
  }

  function patch(id: string, p: Partial<BlessStickyNote>) {
    updateNotes(value.map((n) => (n.id === id ? { ...n, ...p } : n)));
  }

  function add() {
    const i = value.length;
    const id = `n${Date.now().toString(36)}${seq++}`;
    // new notes step down and to the right, so they do not hide each other
    const at = { x: 16 + ((i * 24) % 200), y: 16 + ((i * 24) % 120) };
    updateNotes([...value, { id, text: "", ...at, color: COLORS[i % COLORS.length] }]);
    tick().then(() =>
      board?.querySelector<HTMLTextAreaElement>(`[data-note="${id}"] textarea`)?.focus(),
    );
  }

  function remove(id: string) {
    const i = value.findIndex((n) => n.id === id);
    updateNotes(value.filter((n) => n.id !== id));
    // keep the place: the next note takes the focus, or the add button after the last note
    tick().then(() => {
      const handles = board?.querySelectorAll<HTMLElement>(".bless-sticky__handle") ?? [];
      (handles[Math.min(i, handles.length - 1)] ?? adder)?.focus();
    });
  }

  function cycle(n: BlessStickyNote) {
    patch(n.id, { color: COLORS[(COLORS.indexOf(n.color ?? "yellow") + 1) % COLORS.length] });
  }

  function onKey(e: KeyboardEvent, n: BlessStickyNote) {
    const step = e.shiftKey ? 40 : 10;
    const dirs: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const d = dirs[e.key];
    if (!d) return;
    e.preventDefault();
    // move from where the note shows, which a narrow board can put left of its saved place
    const at = clamp(n.x, n.y);
    patch(n.id, clamp(at.x + d[0], at.y + d[1]));
  }

  function down(e: PointerEvent, n: BlessStickyNote) {
    if (!board) return;
    const r = board.getBoundingClientRect();
    const at = clamp(n.x, n.y);
    drag = { id: n.id, dx: e.clientX - r.left - at.x, dy: e.clientY - r.top - at.y };
    const handle = e.currentTarget as HTMLElement;
    handle.focus(); // brings the note to the front
    handle.setPointerCapture?.(e.pointerId);
  }

  function move(e: PointerEvent) {
    if (!drag || !board) return;
    const r = board.getBoundingClientRect();
    const n = value.find((x) => x.id === drag!.id);
    if (n) patch(n.id, clamp(e.clientX - r.left - drag.dx, e.clientY - r.top - drag.dy));
  }

  function up() {
    drag = undefined;
  }
</script>

<div class={["bless-sticky", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <button bind:this={adder} type="button" class="bless-sticky__add" onclick={add}>
    + {text.add}
  </button>
  <div
    bind:this={board}
    class="bless-sticky__board"
    role="region"
    aria-label={text.board}
    style={`block-size:${height}px`}
  >
    {#each value as n, i (n.id)}
      <article
        class={`bless-sticky__note is-${n.color ?? "yellow"}`}
        data-note={n.id}
        style={`inset-inline-start:max(0px,min(${n.x}px,100% - ${W}px));inset-block-start:${n.y}px`}
        aria-label={text.note(i + 1)}
      >
        <div class="bless-sticky__bar">
          <button
            type="button"
            class="bless-sticky__handle"
            aria-label={text.move}
            title={text.move}
            onpointerdown={(e) => down(e, n)}
            onpointermove={move}
            onpointerup={up}
            onpointercancel={up}
            onkeydown={(e) => onKey(e, n)}
          >
            ⠿
          </button>
          <button
            type="button"
            class="bless-sticky__tool"
            aria-label={text.color}
            title={text.color}
            onclick={() => cycle(n)}
          >
            ◐
          </button>
          <button
            type="button"
            class="bless-sticky__tool"
            aria-label={text.remove}
            title={text.remove}
            onclick={() => remove(n.id)}
          >
            ✕
          </button>
        </div>
        <textarea
          class="bless-sticky__text"
          value={n.text}
          aria-label={text.note(i + 1)}
          oninput={(e) => patch(n.id, { text: e.currentTarget.value })}></textarea>
      </article>
    {/each}
  </div>
</div>
