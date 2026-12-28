<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Region } from "@blessing-ui/core/utils/annotate";

  export type { Region as BlessRegion };

  export interface BlessAnnotatorLabels {
    tools: string;
    select: string;
    box: string;
    pin: string;
    add: string;
    remove: string;
    name: string;
    regions: string;
    regionName: (kind: "box" | "pin", n: number, label: string) => string;
    added: (name: string) => string;
    removed: (name: string) => string;
    moved: (x: number, y: number) => string;
    hint: string;
  }

  export interface BlessAnnotatorProps extends BlessExpressionOptions {
    src: string;
    alt?: string;
    /** off: the marks are shown and selected, nothing is drawn, moved or removed */
    editable?: boolean;
    label?: string;
    labels?: Partial<BlessAnnotatorLabels>;
    /** the marks, as fractions of the image */
    value?: Region[];
    selected?: string | null;
    /** what a drag or click on the empty image does */
    tool?: "select" | "box" | "pin";
    class?: string;
    onchange?: (regions: Region[]) => void;
    onselect?: (id: string | null) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import {
    boxFrom,
    isBox,
    MIN_SIDE,
    moveRegion,
    nextId,
    resizeRegion,
  } from "@blessing-ui/core/utils/annotate";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessAnnotator.css";

  const TOOLS = ["select", "box", "pin"] as const;
  const ARROW_DIRS: Record<string, readonly [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  };

  type Drag =
    | { kind: "draw"; from: { x: number; y: number } }
    | { kind: "move" | "size"; r: Region; from: { x: number; y: number } };

  let {
    expression,
    expressionMotion,
    src,
    alt = "",
    editable = true,
    label = "Annotated image",
    labels,
    value = $bindable<Region[]>([]),
    selected = $bindable<string | null>(null),
    tool = $bindable<"select" | "box" | "pin">("box"),
    class: className = "",
    onchange,
    onselect,
    ...rest
  }: BlessAnnotatorProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAnnotator");
  const text = $derived.by<BlessAnnotatorLabels>(() => {
    const merged = {
      tools: "Tools",
      select: "Select",
      box: "Box",
      pin: "Pin",
      add: "Add at centre",
      remove: "Remove",
      name: "Name",
      regions: "Marks",
      added: (n: string) => `${n} added`,
      removed: (n: string) => `${n} removed`,
      moved: (x: number, y: number) => `${x}% across, ${y}% down`,
      hint: "Arrow keys move the mark, Alt with arrows resizes a box, Delete removes it.",
      ...(pack() as Partial<BlessAnnotatorLabels>),
      ...labels,
    };
    return {
      ...merged,
      regionName:
        merged.regionName ??
        ((k: "box" | "pin", n: number, l: string) =>
          `${k === "box" ? merged.box : merged.pin} ${n}${l ? `: ${l}` : ""}`),
    };
  });

  const id = $props.id();
  const hint = `${id}-hint`;
  let stage = $state<HTMLDivElement | undefined>();
  let nameInput = $state<HTMLInputElement | undefined>();
  let live = $state("");
  let drag: Drag | null = null;
  let draft = $state<ReturnType<typeof boxFrom> | null>(null);

  const current = $derived(value.find((r) => r.id === selected));
  const tab = $derived(selected ?? value[0]?.id);

  function pct(n: number): string {
    return `${n * 100}%`;
  }

  function place(r: Region): string {
    const base = `left:${pct(r.x)};top:${pct(r.y)}`;
    return isBox(r) ? `${base};width:${pct(r.w)};height:${pct(r.h)}` : base;
  }

  function nameOf(r: Region): string {
    return text.regionName(isBox(r) ? "box" : "pin", value.indexOf(r) + 1, r.label);
  }

  function point(e: PointerEvent): { x: number; y: number } {
    if (!stage) return { x: 0, y: 0 };
    const b = stage.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - b.left) / (b.width || 1))),
      y: Math.min(1, Math.max(0, (e.clientY - b.top) / (b.height || 1))),
    };
  }

  function selectRegion(nextIdValue: string | null) {
    selected = nextIdValue;
    onselect?.(nextIdValue);
  }

  function patch(r: Region) {
    const next = value.map((m) => (m.id === r.id ? r : m));
    value = next;
    onchange?.(next);
  }

  function add(r: Omit<Region, "id" | "label">) {
    const region: Region = { id: nextId(value), label: "", ...r };
    const all = [...value, region];
    value = all;
    onchange?.(all);
    selectRegion(region.id);
    live = text.added(text.regionName(isBox(region) ? "box" : "pin", all.length, ""));
    void tick().then(() => nameInput?.focus());
  }

  function addAtCentre() {
    if (tool === "pin") add({ x: 0.5, y: 0.5 });
    else add({ x: 0.35, y: 0.35, w: 0.3, h: 0.3 });
  }

  function remove(r: Region) {
    const name = nameOf(r);
    const i = value.indexOf(r);
    const next = value.filter((m) => m !== r);
    const nextSelected = next[Math.min(i, next.length - 1)]?.id ?? null;
    value = next;
    onchange?.(next);
    selectRegion(nextSelected);
    live = text.removed(name);
    void tick().then(() => (nextSelected ? focusRegion(nextSelected) : stage?.focus()));
  }

  function focusRegion(rid: string) {
    if (typeof CSS === "undefined" || !stage) return;
    stage.querySelector<HTMLElement>(`[data-region="${CSS.escape(rid)}"]`)?.focus();
  }

  // pointer: draw on the image, drag a mark, drag a box's corner
  function stageDown(e: PointerEvent) {
    if (e.button || (e.target as HTMLElement | null)?.closest("[data-region]")) return;
    selectRegion(null);
    if (!editable || tool === "select") return;
    const p = point(e);
    if (tool === "pin") {
      add({ x: p.x, y: p.y });
      return;
    }
    stage?.setPointerCapture?.(e.pointerId);
    drag = { kind: "draw", from: p };
    draft = boxFrom(p, p);
  }

  function regionDown(r: Region, e: PointerEvent, kind: "move" | "size") {
    if (e.button) return;
    e.stopPropagation();
    selectRegion(r.id);
    if (!editable) return;
    stage?.setPointerCapture?.(e.pointerId);
    drag = { kind, r, from: point(e) };
  }

  function move(e: PointerEvent) {
    if (!drag) return;
    const p = point(e);
    if (drag.kind === "draw") draft = boxFrom(drag.from, p);
    else if (drag.kind === "move") patch(moveRegion(drag.r, p.x - drag.from.x, p.y - drag.from.y));
    else patch(resizeRegion(drag.r, p.x - drag.from.x, p.y - drag.from.y));
  }

  function up() {
    const d = draft;
    const was = drag;
    drag = null;
    draft = null;
    if (was?.kind === "draw" && d && d.w >= MIN_SIDE && d.h >= MIN_SIDE) add(d);
  }

  // keyboard on a mark
  function onKey(r: Region, e: KeyboardEvent) {
    if ((e.target as HTMLElement | null)?.closest("input")) return;
    const dir = ARROW_DIRS[e.key];
    if (dir && editable) {
      e.preventDefault();
      const s = e.shiftKey ? 0.05 : 0.01;
      const next = e.altKey
        ? resizeRegion(r, dir[0] * s, dir[1] * s)
        : moveRegion(r, dir[0] * s, dir[1] * s);
      patch(next);
      live = text.moved(Math.round(next.x * 100), Math.round(next.y * 100));
    } else if ((e.key === "Delete" || e.key === "Backspace") && editable) {
      e.preventDefault();
      remove(r);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectRegion(r.id);
      void tick().then(() => nameInput?.focus());
    }
  }

  function setName(v: string) {
    if (current) patch({ ...current, label: v });
  }
</script>

<div class={["bless-annot", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if editable}
    <div class="bless-annot__bar" role="toolbar" aria-label={text.tools}>
      {#each TOOLS as t (t)}
        <BlessButton
          size="sm"
          variant={tool === t ? "solid" : "outline"}
          aria-pressed={tool === t}
          onclick={() => (tool = t)}
        >
          {text[t]}
        </BlessButton>
      {/each}
      <BlessButton size="sm" variant="ghost" onclick={addAtCentre}>{text.add}</BlessButton>
      <BlessButton
        size="sm"
        variant="ghost"
        disabled={!current}
        onclick={() => {
          if (current) remove(current);
        }}
      >
        {text.remove}
      </BlessButton>
    </div>
  {/if}
  <div
    bind:this={stage}
    class={[
      "bless-annot__stage",
      `bless-annot__stage--${tool}`,
      !editable ? "bless-annot__stage--ro" : "",
    ]
      .filter(Boolean)
      .join(" ")}
    role="group"
    aria-label={label}
    aria-describedby={hint}
    tabindex="-1"
    onpointerdown={stageDown}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
  >
    <img class="bless-annot__img" {src} {alt} draggable="false" />
    {#each value as r, i (r.id)}
      <div
        class={[
          "bless-annot__mark",
          isBox(r) ? "bless-annot__mark--box" : "bless-annot__mark--pin",
          selected === r.id ? "bless-annot__mark--sel" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={place(r)}
        data-region={r.id}
        role="button"
        aria-pressed={selected === r.id}
        aria-label={nameOf(r)}
        tabindex={tab === r.id ? 0 : -1}
        onpointerdown={(e) => regionDown(r, e, "move")}
        onkeydown={(e) => onKey(r, e)}
        onfocus={() => selectRegion(r.id)}
      >
        <span class="bless-annot__num" aria-hidden="true">{i + 1}</span>
        {#if editable && isBox(r) && selected === r.id}
          <span
            class="bless-annot__handle"
            aria-hidden="true"
            onpointerdown={(e) => regionDown(r, e, "size")}
          ></span>
        {/if}
      </div>
    {/each}
    {#if draft}
      <div
        class="bless-annot__mark bless-annot__mark--box bless-annot__mark--draft"
        style={place({ id: "", label: "", ...draft })}
      ></div>
    {/if}
  </div>
  {#if current && editable}
    <div class="bless-annot__edit">
      <label class="bless-annot__field">
        <span>{text.name}</span>
        <input
          bind:this={nameInput}
          class="bless-annot__input"
          type="text"
          value={current.label}
          oninput={(e) => setName(e.currentTarget.value)}
        />
      </label>
    </div>
  {/if}
  {#if value.length}
    <ol class="bless-annot__list" aria-label={text.regions}>
      {#each value as r (r.id)}
        <li>
          <button
            type="button"
            class="bless-annot__item"
            aria-pressed={selected === r.id}
            onclick={() => {
              selectRegion(r.id);
              focusRegion(r.id);
            }}
          >
            {nameOf(r)}
          </button>
        </li>
      {/each}
    </ol>
  {/if}
  <span id={hint} hidden>{text.hint}</span>
  <span class="bless-annot__live bless-sr" aria-live="polite">{live}</span>
</div>
