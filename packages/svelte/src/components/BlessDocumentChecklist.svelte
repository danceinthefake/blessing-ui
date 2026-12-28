<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessChecklistDocState =
    "missing" | "uploaded" | "checking" | "accepted" | "rejected";

  export interface BlessChecklistDoc {
    id: string;
    name: string;
    hint?: string;
    required?: boolean;
    /** the file types, as for the accept attribute of a file input */
    accept?: string;
    state: BlessChecklistDocState;
    /** the name of the file that the person sent */
    file?: string;
    /** why the document was not accepted */
    reason?: string;
  }

  export interface BlessDocumentChecklistLabels extends Record<BlessChecklistDocState, string> {
    progress: (done: number, total: number) => string;
    required: string;
    optional: string;
    upload: string;
    replace: string;
    remove: (name: string) => string;
  }

  export interface BlessDocumentChecklistProps extends BlessExpressionOptions {
    docs: BlessChecklistDoc[];
    labels?: Partial<BlessDocumentChecklistLabels>;
    class?: string;
    onupload?: (id: string, file: File) => void;
    onremove?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessDocumentChecklist.css";

  let {
    expression,
    expressionMotion,
    docs,
    labels,
    class: className = "",
    onupload,
    onremove,
    ...rest
  }: BlessDocumentChecklistProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDocumentChecklist");
  const id = $props.id();

  const MARK: Record<BlessChecklistDocState, string> = {
    missing: "○",
    uploaded: "●",
    checking: "◐",
    accepted: "✓",
    rejected: "✕",
  };

  const text = $derived<BlessDocumentChecklistLabels>({
    missing: "Not sent",
    uploaded: "Sent",
    checking: "Being checked",
    accepted: "Accepted",
    rejected: "Not accepted",
    progress: (d: number, t: number) => `${d} of ${t} required documents sent`,
    required: "Required",
    optional: "Optional",
    upload: "Upload",
    replace: "Replace",
    remove: (n: string) => `Remove ${n}`,
    ...(pack() as Partial<BlessDocumentChecklistLabels>),
    ...labels,
  });

  const required = $derived(docs.filter((d) => d.required));
  const done = $derived(
    required.filter((d) => d.state !== "missing" && d.state !== "rejected").length,
  );

  function pick(d: BlessChecklistDoc, e: Event) {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    if (f) onupload?.(d.id, f);
    input.value = "";
  }

  // the button says Upload or Replace; screen readers also hear the name of the document
  function action(d: BlessChecklistDoc): "upload" | "replace" {
    return d.state === "missing" ? "upload" : "replace";
  }
</script>

<div class={["bless-docs", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-docs__progress">
    <span role="status">{text.progress(done, required.length)}</span>
    <span class="bless-docs__bar" aria-hidden="true">
      <span style:inline-size={`${required.length ? (done / required.length) * 100 : 0}%`}></span>
    </span>
  </div>
  <ul class="bless-stagger bless-docs__list" role="list">
    {#each docs as d (d.id)}
      <li>
        <div class={`bless-docs__item is-${d.state}`}>
          <span class="bless-docs__mark" aria-hidden="true">{MARK[d.state]}</span>
          <span class="bless-docs__main">
            <span class="bless-docs__name">
              {d.name}
              <span class="bless-docs__need">{d.required ? text.required : text.optional}</span>
            </span>
            {#if d.hint}
              <span class="bless-docs__hint">{d.hint}</span>
            {/if}
            <span class="bless-docs__state">
              {text[d.state]}{#if d.file}{" · "}{d.file}{/if}
            </span>
            {#if d.state === "rejected" && d.reason}
              <span class="bless-docs__reason">{d.reason}</span>
            {/if}
          </span>
          {#if d.state !== "accepted" && d.state !== "checking"}
            <span class="bless-docs__actions">
              <input
                id={`${id}-${d.id}`}
                type="file"
                class="bless-sr"
                accept={d.accept}
                onchange={(e) => pick(d, e)}
              />
              <label for={`${id}-${d.id}`} class="bless-docs__upload">
                {text[action(d)]}<span class="bless-sr">{` ${d.name}`}</span>
              </label>
              {#if d.state === "uploaded"}
                <button
                  type="button"
                  aria-label={text.remove(d.name)}
                  onclick={() => onremove?.(d.id)}
                >
                  ✕
                </button>
              {/if}
            </span>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
</div>
