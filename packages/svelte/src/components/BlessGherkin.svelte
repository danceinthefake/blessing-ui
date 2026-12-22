<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessGherkinExample } from "@blessing-ui/core/helpers/gherkin";

  export type { BlessGherkinExample };

  export interface BlessGherkinLabels {
    copy: string;
    copied: string;
    copiedLive: string;
    examples: string;
  }

  export interface BlessGherkinProps extends BlessExpressionOptions {
    code: string;
    title?: string;
    description?: string;
    examples?: BlessGherkinExample[];
    copy?: boolean;
    wrap?: boolean;
    label?: string;
    labels?: Partial<BlessGherkinLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tokenizeGherkin } from "@blessing-ui/core/helpers/gherkin";
  import { copyText } from "@blessing-ui/core/utils/copyText";
  import BlessTable from "./BlessTable.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessGherkin.css";

  let {
    expression,
    expressionMotion,
    code,
    title,
    description,
    examples = [],
    copy = true,
    wrap = true,
    label = "Gherkin scenario",
    labels = {},
    class: className = "",
    ...rest
  }: BlessGherkinProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const lines = $derived(tokenizeGherkin(code));
  const copyLabel = $derived(labels.copy ?? "Copy");
  const copiedLabel = $derived(labels.copied ?? "Copied");
  const copiedLive = $derived(labels.copiedLive ?? "Scenario copied to clipboard");
  const examplesLabel = $derived(labels.examples ?? "Examples");

  async function onCopy() {
    await copyText(code);
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      copied = false;
    }, 1500);
  }

  function toTableData(ex: BlessGherkinExample) {
    const columns = ex.headers.map((header, idx) => ({
      key: `c${idx}`,
      label: header,
    }));
    const rows = ex.rows.map((cells, rIdx) => {
      const record: Record<string, string> = { _id: String(rIdx) };
      ex.headers.forEach((_, cIdx) => {
        record[`c${cIdx}`] = cells[cIdx] ?? "";
      });
      return record;
    });
    return { columns, rows };
  }
</script>

<figure
  class={["bless-gherkin", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {#if description}
    <p class="bless-gherkin__desc">{description}</p>
  {/if}

  <div class="bless-gherkin__frame">
    {#if title || copy}
      <div class="bless-gherkin__head">
        <span class="bless-gherkin__title">{title ?? "Gherkin"}</span>
        {#if copy}
          <button type="button" class="bless-gherkin__copy" onclick={onCopy}>
            {copied ? copiedLabel : copyLabel}
          </button>
          <span class="bless-sr" role="status" aria-live="polite">
            {copied ? copiedLive : ""}
          </span>
        {/if}
      </div>
    {/if}

    <pre
      class={["bless-gherkin__pre", wrap ? "bless-gherkin__pre--wrap" : ""]
        .filter(Boolean)
        .join(" ")}><code class="bless-gherkin__code"
        >{#each lines as line, i (i)}<span
            class={[
              "bless-gherkin__line",
              line.kind === "step" ? "bless-gherkin__line--step" : "",
              line.kind === "header" ? "bless-gherkin__line--header" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            >{#each line.tokens as tok, j (j)}{#if tok.kind === "keyword"}<span
                  class="bless-gherkin__kw">{tok.text}</span
                >{:else if tok.kind === "placeholder"}<span class="bless-gherkin__placeholder"
                  >{tok.text}</span
                >{:else if tok.kind === "tag"}<span class="bless-gherkin__tag">{tok.text}</span
                >{:else if tok.kind === "comment"}<span class="bless-gherkin__comment"
                  >{tok.text}</span
                >{:else}{tok.text}{/if}{/each}{i < lines.length - 1 ? "\n" : ""}</span
          >{/each}</code
      ></pre>
  </div>

  {#each examples as ex, idx (idx)}
    {#if ex.headers.length > 0}
      {@const data = toTableData(ex)}
      <div class="bless-gherkin__examples">
        <p class="bless-gherkin__examples-title">
          {ex.name ? `${examplesLabel} — ${ex.name}` : examplesLabel}
        </p>
        <BlessTable columns={data.columns} rows={data.rows} rowKey="_id" striped stack={false} />
      </div>
    {/if}
  {/each}
</figure>
