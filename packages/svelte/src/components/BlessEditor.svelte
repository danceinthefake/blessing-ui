<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  // Structural stand-in for a Tiptap Editor so the shipped d.ts does not depend on @tiptap/*.
  // Any object with chain().focus().<command>().run(), isActive() and can() fits.
  export interface BlessEditorChain {
    run: () => boolean;
    toggleBold?: () => { run: () => boolean };
    toggleItalic?: () => { run: () => boolean };
    toggleStrike?: () => { run: () => boolean };
    toggleCode?: () => { run: () => boolean };
    toggleHeading?: (attrs: { level: 1 | 2 | 3 }) => { run: () => boolean };
    toggleBulletList?: () => { run: () => boolean };
    toggleOrderedList?: () => { run: () => boolean };
    toggleBlockquote?: () => { run: () => boolean };
    toggleCodeBlock?: () => { run: () => boolean };
    setHorizontalRule?: () => { run: () => boolean };
    undo?: () => { run: () => boolean };
    redo?: () => { run: () => boolean };
  }

  export interface BlessEditorLike {
    chain: () => { focus: () => BlessEditorChain };
    isActive: (name: string, attrs?: Record<string, unknown>) => boolean;
    can: () => { undo: () => boolean; redo: () => boolean };
  }

  export type BlessEditorTool =
    | "bold"
    | "italic"
    | "strike"
    | "code"
    | "h1"
    | "h2"
    | "h3"
    | "bulletList"
    | "orderedList"
    | "blockquote"
    | "codeBlock"
    | "hr"
    | "undo"
    | "redo"
    | "|";

  export interface BlessEditorProps extends BlessExpressionOptions {
    /** the Tiptap editor instance; the content goes in the default children snippet */
    editor: BlessEditorLike | null | undefined;
    tools?: BlessEditorTool[];
    label?: string;
    /** rename tools by key: `{ bold: "Tebal", h1: "Judul 1" }` */
    labels?: Partial<Record<Exclude<BlessEditorTool, "|">, string>>;
    disabled?: boolean;
    /** min height of the writing area */
    minHeight?: string;
    class?: string;
    toolbar?: Snippet<[{ editor: BlessEditorLike | null | undefined }]>;
    children?: Snippet;
    footer?: Snippet<[{ editor: BlessEditorLike | null | undefined }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useRovingFocus } from "../runes/useRovingFocus.svelte";
  import "@blessing-ui/core/styles/components/BlessEditor.css";

  const DEFAULT_TOOLS: BlessEditorTool[] = [
    "bold",
    "italic",
    "strike",
    "code",
    "|",
    "h1",
    "h2",
    "|",
    "bulletList",
    "orderedList",
    "blockquote",
    "codeBlock",
    "hr",
    "|",
    "undo",
    "redo",
  ];

  let {
    expression,
    expressionMotion,
    editor,
    tools = DEFAULT_TOOLS,
    label = "Formatting",
    labels,
    disabled = false,
    minHeight = "160px",
    class: className = "",
    toolbar: toolbarSnippet,
    children,
    footer,
    ...rest
  }: BlessEditorProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEditor");
  let toolbarEl = $state<HTMLElement | undefined>(undefined);
  useRovingFocus(() => toolbarEl); // toolbar pattern: one tab stop, arrows between tools

  let rev = $state(0);

  type ToolKey = Exclude<BlessEditorTool, "|">;
  type Def = {
    title: string;
    icon: string;
    run: (e: BlessEditorLike) => unknown;
    active?: (e: BlessEditorLike) => boolean;
    can?: (e: BlessEditorLike) => boolean;
  };

  function focusChain(e: BlessEditorLike): BlessEditorChain {
    return e.chain().focus();
  }

  const defs: Record<ToolKey, Def> = {
    bold: {
      title: "Bold",
      icon: "B",
      run: (e) => focusChain(e).toggleBold?.().run(),
      active: (e) => e.isActive("bold"),
    },
    italic: {
      title: "Italic",
      icon: "I",
      run: (e) => focusChain(e).toggleItalic?.().run(),
      active: (e) => e.isActive("italic"),
    },
    strike: {
      title: "Strikethrough",
      icon: "S",
      run: (e) => focusChain(e).toggleStrike?.().run(),
      active: (e) => e.isActive("strike"),
    },
    code: {
      title: "Inline code",
      icon: "‹›",
      run: (e) => focusChain(e).toggleCode?.().run(),
      active: (e) => e.isActive("code"),
    },
    h1: {
      title: "Heading 1",
      icon: "H1",
      run: (e) => focusChain(e).toggleHeading?.({ level: 1 }).run(),
      active: (e) => e.isActive("heading", { level: 1 }),
    },
    h2: {
      title: "Heading 2",
      icon: "H2",
      run: (e) => focusChain(e).toggleHeading?.({ level: 2 }).run(),
      active: (e) => e.isActive("heading", { level: 2 }),
    },
    h3: {
      title: "Heading 3",
      icon: "H3",
      run: (e) => focusChain(e).toggleHeading?.({ level: 3 }).run(),
      active: (e) => e.isActive("heading", { level: 3 }),
    },
    bulletList: {
      title: "Bullet list",
      icon: "•",
      run: (e) => focusChain(e).toggleBulletList?.().run(),
      active: (e) => e.isActive("bulletList"),
    },
    orderedList: {
      title: "Numbered list",
      icon: "1.",
      run: (e) => focusChain(e).toggleOrderedList?.().run(),
      active: (e) => e.isActive("orderedList"),
    },
    blockquote: {
      title: "Quote",
      icon: "❝",
      run: (e) => focusChain(e).toggleBlockquote?.().run(),
      active: (e) => e.isActive("blockquote"),
    },
    codeBlock: {
      title: "Code block",
      icon: "{ }",
      run: (e) => focusChain(e).toggleCodeBlock?.().run(),
      active: (e) => e.isActive("codeBlock"),
    },
    hr: {
      title: "Rule",
      icon: "―",
      run: (e) => focusChain(e).setHorizontalRule?.().run(),
    },
    undo: {
      title: "Undo",
      icon: "↶",
      run: (e) => focusChain(e).undo?.().run(),
      can: (e) => e.can().undo(),
    },
    redo: {
      title: "Redo",
      icon: "↷",
      run: (e) => focusChain(e).redo?.().run(),
      can: (e) => e.can().redo(),
    },
  };

  function titleOf(t: ToolKey): string {
    return labels?.[t] ?? (pack()[t] as string | undefined) ?? defs[t].title;
  }

  function isToolActive(t: ToolKey): boolean {
    void rev;
    return !!(editor && defs[t].active?.(editor));
  }

  function isToolDisabled(t: ToolKey): boolean {
    void rev;
    if (disabled || !editor) return true;
    return defs[t].can ? !defs[t].can(editor) : false;
  }

  function runTool(t: ToolKey) {
    if (!editor) return;
    defs[t].run(editor);
    rev += 1;
  }
</script>

<div
  class={["bless-editor", disabled ? "bless-editor--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  style:--_min={minHeight}
  {...rest}
  {...expressionFrame()}
>
  <div bind:this={toolbarEl} class="bless-editor__toolbar" role="toolbar" aria-label={label}>
    {#if toolbarSnippet}
      {@render toolbarSnippet({ editor })}
    {:else}
      {#each tools as t, i (i)}
        {#if t === "|"}
          <span class="bless-editor__sep" aria-hidden="true"></span>
        {:else}
          <button
            type="button"
            class={["bless-editor__tool", isToolActive(t) ? "bless-editor__tool--on" : ""]
              .filter(Boolean)
              .join(" ")}
            title={titleOf(t)}
            aria-label={titleOf(t)}
            aria-pressed={defs[t].active ? isToolActive(t) : undefined}
            disabled={isToolDisabled(t)}
            onmousedown={(e) => e.preventDefault()}
            onclick={() => runTool(t)}
          >
            <!-- drawn by CSS: "H1" is an icon for "Heading 1", not text to say -->
            <span class="bless-editor__icon" data-icon={defs[t].icon} aria-hidden="true"></span>
          </button>
        {/if}
      {/each}
    {/if}
  </div>
  <div class="bless-editor__content">{@render children?.()}</div>
  {#if footer}
    <div class="bless-editor__footer">{@render footer({ editor })}</div>
  {/if}
</div>
