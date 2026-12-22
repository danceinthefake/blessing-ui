<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessShortcutRecorderLabels {
    button: (label: string, combo: string) => string;
    pressKeys: string;
    recording: string;
    set: (combo: string) => string;
    needsModifier: (combo: string) => string;
    usedBy: (combo: string, by: string) => string;
    taken: (combo: string) => string;
  }

  export interface BlessShortcutRecorderProps extends BlessExpressionOptions {
    taken?: string[] | Record<string, string>;
    allowBare?: boolean;
    disabled?: boolean;
    label?: string;
    placeholder?: string;
    labels?: Partial<BlessShortcutRecorderLabels>;
    value?: string;
    id?: string;
    class?: string;
    onconflict?: (combo: string, by: string | undefined) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import {
    isModifierKey,
    shortcutFromEvent,
    splitShortcut,
  } from "@blessing-ui/core/utils/shortcut";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessKbd from "./BlessKbd.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessShortcutRecorder.css";

  let {
    expression,
    expressionMotion,
    taken,
    allowBare = false,
    disabled = false,
    label = "Shortcut",
    placeholder = "Not set",
    labels,
    value = $bindable(""),
    id: idProp,
    class: className = "",
    onconflict,
    ...rest
  }: BlessShortcutRecorderProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessShortcutRecorder");
  const text = $derived<BlessShortcutRecorderLabels>({
    button: (l: string, c: string) => `${l}: ${c || "not set"}. Press Enter to change.`,
    pressKeys: "Press keys…",
    recording: "Recording. Press the keys you want. Escape cancels, Backspace clears.",
    set: (c: string) => `Set to ${c}`,
    needsModifier: (c: string) => `Add Ctrl, Alt or Meta to ${c}`,
    usedBy: (c: string, by: string) => `${c} is already used by ${by}`,
    taken: (c: string) => `${c} is already taken`,
    ...(pack() as Partial<BlessShortcutRecorderLabels>),
    ...labels,
  });

  const generatedId = $props.id();
  const id = $derived(idProp ?? generatedId);
  let recording = $state(false);
  let held = $state("");
  let error = $state("");
  let live = $state("");
  let btn = $state<HTMLButtonElement | undefined>();

  const owner = (combo: string) =>
    Array.isArray(taken) ? (taken.includes(combo) ? "" : undefined) : taken?.[combo];

  const shown = $derived(recording ? held : value);
  const parts = $derived(shown ? splitShortcut(shown) : []);

  export function start() {
    if (disabled) return;
    recording = true;
    held = "";
    error = "";
    live = text.recording;
  }

  function stop(msg = "") {
    recording = false;
    held = "";
    live = msg;
  }

  const needsModifier = (combo: string) =>
    !allowBare &&
    !/^(Ctrl|Alt|Meta)\+/.test(combo.replace(/Shift\+/, "")) &&
    !/^F\d{1,2}$/.test(combo.split("+").at(-1)!);

  function onKey(e: KeyboardEvent) {
    if (!recording) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        start();
      }
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (isModifierKey(e)) {
      held = [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Meta"]
        .filter(Boolean)
        .join("+");
      return;
    }
    const bare = !e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey;
    if (bare && e.key === "Escape") return stop("Cancelled");
    if (bare && (e.key === "Backspace" || e.key === "Delete")) {
      value = "";
      error = "";
      return stop("Cleared");
    }
    const combo = shortcutFromEvent(e);
    if (!combo) return;
    if (needsModifier(combo)) {
      held = combo;
      error = text.needsModifier(combo);
      live = error;
      return;
    }
    const by = owner(combo);
    if (by !== undefined && combo !== value) {
      held = combo;
      error = by ? text.usedBy(combo, by) : text.taken(combo);
      live = error;
      onconflict?.(combo, by || undefined);
      return;
    }
    value = combo;
    error = "";
    stop(text.set(combo));
  }

  function onKeyup(e: KeyboardEvent) {
    if (recording && isModifierKey(e) && !error) {
      held = [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Meta"]
        .filter(Boolean)
        .join("+");
    }
  }

  export function focus() {
    btn?.focus();
  }
</script>

<div
  class={[
    "bless-shortcut",
    recording ? "bless-shortcut--rec" : "",
    error ? "bless-shortcut--bad" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <button
    {id}
    bind:this={btn}
    type="button"
    class="bless-shortcut__btn"
    {disabled}
    aria-label={text.button(label, value)}
    aria-describedby={error ? `${id}-err` : undefined}
    onclick={() => (recording ? stop() : start())}
    onkeydown={onKey}
    onkeyup={onKeyup}
    onblur={() => recording && stop()}
  >
    {#if recording && !parts.length}
      <span class="bless-shortcut__hint">{text.pressKeys}</span>
    {:else if parts.length}
      <BlessKbd keys={parts} />
    {:else}
      <span class="bless-shortcut__hint">{placeholder}</span>
    {/if}
  </button>
  {#if error}
    <p id="{id}-err" class="bless-shortcut__error" role="alert">{error}</p>
  {/if}
  <span class="bless-shortcut__live bless-sr" aria-live="polite">{live}</span>
</div>
