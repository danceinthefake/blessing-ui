<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessShortcut {
    keys: string | string[];
    description: string;
  }

  export interface BlessShortcutGroup {
    title: string;
    shortcuts: BlessShortcut[];
  }

  export interface BlessShortcutSheetLabels {
    search: string;
    none: string;
    or: string;
  }

  export interface BlessShortcutSheetProps extends BlessExpressionOptions {
    groups: BlessShortcutGroup[];
    search?: boolean;
    labels?: Partial<BlessShortcutSheetLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { splitShortcut } from "@blessing-ui/core/utils/shortcut";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import BlessKbd from "./BlessKbd.svelte";
  import "@blessing-ui/core/styles/components/BlessShortcutSheet.css";

  let {
    expression,
    expressionMotion,
    groups,
    search = true,
    labels,
    class: className = "",
    ...rest
  }: BlessShortcutSheetProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessShortcutSheet");
  const text = $derived<BlessShortcutSheetLabels>({
    search: "Search shortcuts",
    none: "No shortcuts found",
    or: "or",
    ...(pack() as Partial<BlessShortcutSheetLabels>),
    ...labels,
  });

  let query = $state("");
  let apple = $state(false);

  $effect(() => {
    apple = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  });

  const keyName = (k: string) =>
    k === "Mod"
      ? apple
        ? "⌘"
        : "Ctrl"
      : k === "Alt" && apple
        ? "⌥"
        : k === "Meta" && apple
          ? "⌘"
          : k;

  const combos = (s: BlessShortcut) => (Array.isArray(s.keys) ? s.keys : [s.keys]);

  const shown = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return groups
      .map((g) => ({
        ...g,
        shortcuts: q
          ? g.shortcuts.filter(
              (s) =>
                s.description.toLowerCase().includes(q) ||
                combos(s).join(" ").toLowerCase().includes(q),
            )
          : g.shortcuts,
      }))
      .filter((g) => g.shortcuts.length);
  });
</script>

<div
  class={["bless-shortcuts", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if search}
    <BlessInput
      bind:value={query}
      class="bless-shortcuts__search"
      type="search"
      size="sm"
      aria-label={text.search}
      placeholder={text.search}
    />
  {/if}
  {#if !shown.length}
    <p class="bless-shortcuts__none" role="status">{text.none}</p>
  {/if}
  <div class="bless-shortcuts__groups">
    {#each shown as g (g.title)}
      <section class="bless-shortcuts__group">
        <p class="bless-shortcuts__title">{g.title}</p>
        <dl class="bless-shortcuts__list">
          {#each g.shortcuts as s (s.description)}
            <div class="bless-shortcuts__row">
              <dt>{s.description}</dt>
              <dd>
                {#each combos(s) as c, i (c)}
                  {#if i}
                    <span class="bless-shortcuts__or">{text.or}</span>
                  {/if}
                  <BlessKbd keys={splitShortcut(c).map(keyName)} />
                {/each}
              </dd>
            </div>
          {/each}
        </dl>
      </section>
    {/each}
  </div>
</div>
