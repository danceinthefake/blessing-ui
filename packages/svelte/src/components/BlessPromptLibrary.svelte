<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSavedPrompt {
    id: string;
    title: string;
    /** the prompt; write a field as {{name}} */
    text: string;
    tags?: string[];
  }

  export interface BlessPromptLibraryLabels {
    search: string;
    all: string;
    tags: string;
    list: string;
    none: string;
    preview: string;
    use: string;
    pick: string;
  }

  export interface BlessPromptLibraryProps extends BlessExpressionOptions {
    prompts: BlessSavedPrompt[];
    labels?: Partial<BlessPromptLibraryLabels>;
    onuse?: (text: string, prompt: BlessSavedPrompt) => void;
    class?: string;
    [key: string]: unknown;
  }

  /** The names of the fields in a prompt, written as {{name}}, in order and once each. */
  export function promptFields(text: string): string[] {
    return [...new Set([...text.matchAll(/\{\{\s*([\w ]+?)\s*\}\}/g)].map((m) => m[1]!))];
  }

  /** The prompt with its fields filled; an empty field keeps its {{name}}. */
  export function fillPrompt(text: string, values: Record<string, string>): string {
    return text.replace(/\{\{\s*([\w ]+?)\s*\}\}/g, (all, k: string) => values[k]?.trim() || all);
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPromptLibrary.css";

  let {
    expression,
    expressionMotion,
    prompts,
    labels,
    onuse,
    class: className = "",
    ...rest
  }: BlessPromptLibraryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPromptLibrary");
  const text = $derived<BlessPromptLibraryLabels>({
    search: "Search the prompts",
    all: "All",
    tags: "Tags",
    list: "Prompts",
    none: "No prompts match.",
    preview: "Preview",
    use: "Use this prompt",
    pick: "Pick a prompt from the list.",
    ...(pack() as Partial<BlessPromptLibraryLabels>),
    ...labels,
  });

  const id = $props.id();
  let query = $state("");
  let tag = $state("");
  let chosen = $state<string | undefined>(undefined);
  let values = $state<Record<string, string>>({});

  const tags = $derived([...new Set(prompts.flatMap((p) => p.tags ?? []))].sort());
  const shown = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return prompts.filter(
      (p) =>
        (!tag || p.tags?.includes(tag)) &&
        (!q || `${p.title} ${p.text} ${(p.tags ?? []).join(" ")}`.toLowerCase().includes(q)),
    );
  });
  const prompt = $derived(prompts.find((p) => p.id === chosen));
  const fields = $derived(prompt ? promptFields(prompt.text) : []);
  const filled = $derived(prompt ? fillPrompt(prompt.text, values) : "");

  let head = $state<HTMLElement | undefined>();

  async function selectPrompt(promptId: string) {
    if (chosen !== promptId) {
      chosen = promptId;
      values = {};
    }
    await tick();
    head?.focus();
  }

  function setField(name: string, nextValue: string) {
    values[name] = nextValue;
  }
</script>

<div
  class={["bless-prompts", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-prompts__side">
    <input bind:value={query} type="search" aria-label={text.search} placeholder={text.search} />
    {#if tags.length}
      <div class="bless-prompts__tags" role="group" aria-label={text.tags}>
        <button type="button" aria-pressed={!tag} onclick={() => (tag = "")}>
          {text.all}
        </button>
        {#each tags as t (t)}
          <button type="button" aria-pressed={tag === t} onclick={() => (tag = tag === t ? "" : t)}>
            {t}
          </button>
        {/each}
      </div>
    {/if}
    {#if shown.length}
      <ul class="bless-prompts__list" role="list" aria-label={text.list}>
        {#each shown as p (p.id)}
          <li>
            <button type="button" aria-pressed={chosen === p.id} onclick={() => selectPrompt(p.id)}>
              <span class="bless-prompts__title">{p.title}</span>
              <span class="bless-prompts__snip">{p.text}</span>
            </button>
          </li>
        {/each}
      </ul>
    {:else}
      <p class="bless-prompts__none" role="status">{text.none}</p>
    {/if}
  </div>
  <section class="bless-prompts__detail" aria-label={prompt?.title ?? text.preview}>
    {#if prompt}
      <div bind:this={head} class="bless-prompts__head" tabindex="-1">{prompt.title}</div>
      {#each fields as f (f)}
        <div class="bless-prompts__field">
          <label for={`${id}-${f}`}>{f}</label>
          <input
            id={`${id}-${f}`}
            value={values[f] ?? ""}
            oninput={(e) => setField(f, (e.currentTarget as HTMLInputElement).value)}
          />
        </div>
      {/each}
      <div class="bless-prompts__label">{text.preview}</div>
      <div class="bless-prompts__preview">{filled}</div>
      <div>
        <button type="button" class="bless-prompts__use" onclick={() => onuse?.(filled, prompt)}>
          {text.use}
        </button>
      </div>
    {:else}
      <p class="bless-prompts__none">{text.pick}</p>
    {/if}
  </section>
</div>
