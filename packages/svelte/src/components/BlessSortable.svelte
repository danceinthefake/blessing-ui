<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSortableLabels {
    grip: (index: number) => string;
    grabbed: (index: number, total: number) => string;
    moved: (position: number, total: number) => string;
    sent: (list: string, position: number, total: number) => string;
    dropped: (position: number, total: number) => string;
    cancelled: string;
    hint: string;
    groupHint: string;
    roleDescription: string;
  }

  export interface BlessSortableProps<T = unknown> extends BlessExpressionOptions {
    rowKey?: (item: T, index: number) => string | number;
    label?: string;
    /** lay the items out in this many equal columns (a grid); 1 is a list */
    columns?: number;
    group?: string;
    labels?: Partial<BlessSortableLabels>;
    value?: T[];
    class?: string;
    onmove?: (from: number, to: number) => void;
    ontransfer?: (item: T, from: number, to: number) => void;
    item?: Snippet<[{ item: T; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { flip } from "svelte/animate";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import {
    joinGroup,
    membersOf,
    moveItem,
    restoreGroup,
    snapshotGroup,
    transfer,
    useSortable,
    type SortableMember,
  } from "../runes/useSortable.svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSortable.css";

  let {
    expression,
    expressionMotion,
    rowKey,
    label = "Sortable",
    columns = 1,
    group,
    labels,
    value = $bindable<T[]>([]),
    class: className = "",
    onmove,
    ontransfer,
    item: itemSnippet,
    ...rest
  }: BlessSortableProps<T> = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSortable");
  const text = $derived<BlessSortableLabels>({
    grip: (i: number) => `Reorder item ${i}`,
    grabbed: (i: number, n: number) =>
      `Grabbed item ${i} of ${n}. Arrow keys move it, Space drops it, Escape cancels.`,
    moved: (p: number, n: number) => `Moved to position ${p} of ${n}`,
    sent: (l: string, p: number, n: number) => `Moved to ${l}, position ${p} of ${n}`,
    dropped: (p: number, n: number) => `Dropped at position ${p} of ${n}`,
    cancelled: "Cancelled, order restored",
    hint: "Press Space to grab, arrow keys to move, Space to drop, Escape to cancel.",
    groupHint: "Alt with left or right arrow sends it to another list.",
    roleDescription: "sortable item",
    ...(pack() as Partial<BlessSortableLabels>),
    ...labels,
  });

  const uid = $props.id();
  const hint = `${uid}-hint`;

  let root = $state<HTMLElement | undefined>();
  let live = $state("");
  let held = $state<number | null>(null);
  let drop = $state<{ index: number; after: boolean } | null>(null);
  let snapshot: T[] = [];
  let origin = 0;
  let originList: SortableMember;
  let leaveGroup: (() => void) | undefined;

  const animMs = $derived(reducedMotion() ? 0 : undefined);

  function move(from: number, to: number) {
    if (from === to || to < 0 || to >= value.length) return;
    value = moveItem(value, from, to) as T[];
    onmove?.(from, to);
    live = text.moved(to + 1, value.length);
  }

  const grips = () => root?.querySelectorAll<HTMLElement>(".bless-sortable__grip") ?? [];
  const refocus = (i: number) => tick().then(() => grips()[i]?.focus());

  const me: SortableMember = {
    getRoot: () => root,
    list: () => value,
    set: (v) => {
      value = v as T[];
    },
    getDrop: () => drop,
    setDrop: (v) => {
      drop = v;
    },
    vertical: () => columns === 1,
    label: () => label,
    adopt: (i) => {
      held = i;
      refocus(i);
    },
    focus: refocus,
    say: (m) => {
      live = m;
    },
  };
  originList = me;

  function join() {
    leaveGroup?.();
    leaveGroup = group ? joinGroup(group, me) : undefined;
  }

  $effect(() => {
    void group;
    join();
    return () => leaveGroup?.();
  });

  function sendTo(from: number, to: SortableMember, at: number) {
    const total = to.list().length + 1;
    const moved = transfer(me, from, to, at) as T;
    ontransfer?.(moved, from, at);
    to.say(text.sent(to.label(), at + 1, total));
  }

  const sortable = useSortable(() => root, move, undefined, {
    name: () => group,
    self: me,
    onTransfer: sendTo,
  });

  function onKey(i: number, e: KeyboardEvent) {
    const k = logicalKey(e);
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (held == null) {
        held = i;
        snapshot = value.slice();
        origin = i;
        originList = me;
        if (group) snapshotGroup(group);
        live = text.grabbed(i + 1, value.length);
      } else {
        live = text.dropped(held + 1, value.length);
        held = null;
      }
    } else if (e.key === "Escape" && held != null) {
      e.preventDefault();
      if (group) restoreGroup();
      else value = snapshot;
      held = null;
      live = text.cancelled;
      originList.focus(origin);
    } else if (held != null && group && e.altKey && /^Arrow(Left|Right)$/.test(e.key)) {
      e.preventDefault();
      const lists = membersOf(group);
      const to = lists[lists.indexOf(me) + (k === "ArrowLeft" ? -1 : 1)];
      if (!to) return;
      const from = held;
      const at = Math.min(from, to.list().length);
      held = null;
      sendTo(from, to, at);
      to.adopt(at);
    } else if (held != null) {
      const d =
        k === "ArrowUp" || k === "ArrowLeft" ? -1 : k === "ArrowDown" || k === "ArrowRight" ? 1 : 0;
      if (!d) return;
      e.preventDefault();
      move(held, held + d);
      held = Math.min(Math.max(held + d, 0), value.length - 1);
      refocus(held);
    }
  }

  function release() {
    requestAnimationFrame(() => {
      if (held != null && !root?.contains(document.activeElement)) held = null;
    });
  }

  const incoming = (i: number) => (drop?.index === i ? (drop.after ? "after" : "before") : null);

  const side = (i: number) =>
    sortable.over === i && sortable.drag != null && sortable.drag !== i
      ? i > sortable.drag
        ? "after"
        : "before"
      : null;

  const keyOf = (item: T, i: number) => (rowKey ? rowKey(item, i) : i);
</script>

<div
  bind:this={root}
  class={[
    "bless-sortable",
    group ? "bless-sortable--group" : "",
    drop && !value.length ? "bless-sortable--receiving" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <ul
    class={["bless-sortable__list", columns > 1 ? "bless-sortable__list--grid" : ""]
      .filter(Boolean)
      .join(" ")}
    role="list"
    aria-label={label}
    style={columns > 1 ? `--bless-sortable-cols: ${columns}` : undefined}
  >
    {#each value as row, i (keyOf(row, i))}
      <li
        animate:flip={{ duration: animMs }}
        data-sortable-item
        class={[
          "bless-sortable__item",
          sortable.drag === i ? "bless-sortable__item--drag" : "",
          held === i ? "bless-sortable__item--held" : "",
          (side(i) ?? incoming(i)) ? `bless-sortable__item--${side(i) ?? incoming(i)}` : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          type="button"
          class="bless-sortable__grip"
          aria-label={text.grip(i + 1)}
          aria-roledescription={text.roleDescription}
          aria-pressed={held === i}
          aria-describedby={hint}
          onpointerdown={(e) => sortable.grab(i, e)}
          onpointermove={sortable.track}
          onpointerup={sortable.drop}
          onpointercancel={sortable.cancel}
          onkeydown={(e) => onKey(i, e)}
          onblur={release}
        >
          <span aria-hidden="true">⋮⋮</span>
        </button>
        <span class="bless-sortable__body">
          {#if itemSnippet}
            {@render itemSnippet({ item: row, index: i })}
          {:else}
            {String(row)}
          {/if}
        </span>
      </li>
    {/each}
  </ul>
  <span id={hint} hidden>{text.hint}{group ? ` ${text.groupHint}` : ""}</span>
  <span class="bless-sortable__live bless-sr" aria-live="polite">{live}</span>
</div>
