<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  /**
   * Parses CSV text after RFC 4180: fields in double quotes can hold commas, line breaks,
   * and "" for one quote. Lines end in LF or CRLF. Empty lines at the end are dropped.
   */
  export function parseCsv(input: string, sep = ","): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < input.length; i++) {
      const c = input[i]!;
      if (quoted) {
        if (c === '"' && input[i + 1] === '"') {
          field += '"';
          i++;
        } else if (c === '"') {
          quoted = false;
        } else {
          field += c;
        }
      } else if (c === '"' && field === "") {
        quoted = true;
      } else if (c === sep) {
        row.push(field);
        field = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && input[i + 1] === "\n") i++;
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += c;
      }
    }
    if (field !== "" || row.length) {
      row.push(field);
      rows.push(row);
    }
    while (rows.length && rows.at(-1)!.every((f) => f === "")) rows.pop();
    return rows;
  }

  export interface BlessImportField {
    key: string;
    label: string;
    required?: boolean;
  }

  export interface BlessCsvImportLabels {
    file: string;
    readFailed?: string;
    match: string;
    skip: string;
    required: string;
    previewTitle: string;
    rows: (count: number) => string;
    missing: (count: number) => string;
    unmatched: (fields: string) => string;
    import: (count: number) => string;
    empty: string;
  }

  export interface BlessCsvImportProps extends BlessExpressionOptions {
    /** the fields of your records */
    fields: BlessImportField[];
    /** the rows to show in the preview */
    preview?: number;
    labels?: Partial<BlessCsvImportLabels>;
    onimport?: (rows: Record<string, string>[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessCsvImport.css";

  let {
    expression,
    expressionMotion,
    fields,
    preview = 5,
    labels,
    onimport,
    class: className = "",
    ...rest
  }: BlessCsvImportProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCsvImport");
  const text = $derived<BlessCsvImportLabels>({
    file: "CSV file",
    readFailed: "Could not read this file. Choose a CSV file again.",
    match: "Match the columns",
    skip: "Skip",
    required: "required",
    previewTitle: "Preview",
    rows: (n: number) => (n === 1 ? "1 row in the file" : `${n} rows in the file`),
    missing: (n: number) =>
      n === 1
        ? "1 row misses a required value and will be skipped."
        : `${n} rows miss a required value and will be skipped.`,
    unmatched: (f: string) => `Match these required fields: ${f}`,
    import: (n: number) => (n === 1 ? "Import 1 row" : `Import ${n} rows`),
    empty: "The file has no rows.",
    ...(pack() as Partial<BlessCsvImportLabels>),
    ...labels,
  });

  const uid = $props.id();
  let header = $state<string[]>([]);
  let body = $state<string[][]>([]);
  let input: HTMLInputElement;
  let selection = 0;
  let readState = $state<"idle" | "loaded" | "failed">("idle");
  /** the column index for each field, or -1 to skip */
  let map = $state<Record<string, number>>({});

  /** Loads CSV text, for example from a paste or a sample. */
  export function loadText(csv: string) {
    selection++;
    input.value = "";
    previewText(csv);
  }

  function previewText(csv: string) {
    const all = parseCsv(csv);
    header = all[0] ?? [];
    body = all.slice(1);
    readState = "loaded";
    // Match by name without case, spaces, or punctuation across scripts.
    const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
    const same = (h: string, name: string) => norm(h) !== "" && norm(h) === norm(name);
    map = Object.fromEntries(
      fields.map((f) => [f.key, header.findIndex((h) => same(h, f.label) || same(h, f.key))]),
    );
  }

  async function read(file: File | undefined) {
    const mine = ++selection;
    readState = "idle";
    if (!file) return;
    try {
      const csv = await file.text();
      if (mine === selection) previewText(csv);
    } catch {
      if (mine !== selection) return;
      input.value = "";
      readState = "failed";
    }
  }

  const records = $derived(
    body.map((r) =>
      Object.fromEntries(
        fields.map((f) => [f.key, (map[f.key] ?? -1) >= 0 ? (r[map[f.key]!] ?? "").trim() : ""]),
      ),
    ),
  );
  const unmatched = $derived(fields.filter((f) => f.required && (map[f.key] ?? -1) < 0));
  const good = $derived(records.filter((r) => fields.every((f) => !f.required || r[f.key])));
  const missing = $derived(records.length - good.length);
</script>

<div class={["bless-csv", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <label class="bless-csv__file">
    <span class="bless-csv__label">{text.file}</span>
    <input
      bind:this={input}
      type="file"
      accept=".csv,text/csv"
      onchange={(e) => read(e.currentTarget.files?.[0])}
    />
  </label>
  {#if readState === "failed"}
    <p class="bless-csv__note" role="alert">{text.readFailed}</p>
  {:else if readState === "loaded"}
    {#if !body.length}
      <p class="bless-csv__note" role="status">{text.empty}</p>
    {:else}
      <p class="bless-csv__note" role="status">{text.rows(body.length)}</p>
      <fieldset class="bless-csv__map">
        <legend class="bless-csv__label">{text.match}</legend>
        {#each fields as f (f.key)}
          <label class="bless-csv__pair">
            <span>
              {f.label}{#if f.required}<span class="bless-csv__req"> ({text.required})</span>{/if}
            </span>
            <select
              value={map[f.key] ?? -1}
              aria-invalid={f.required && (map[f.key] ?? -1) < 0 ? "true" : undefined}
              onchange={(e) => {
                map[f.key] = Number(e.currentTarget.value);
              }}
            >
              <option value={-1}>{text.skip}</option>
              {#each header as h, i (i)}
                <option value={i}>{h || `#${i + 1}`}</option>
              {/each}
            </select>
          </label>
        {/each}
      </fieldset>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="bless-csv__preview" role="region" aria-label={text.previewTitle} tabindex="0">
        <table>
          <caption class="bless-csv__label">{text.previewTitle}</caption>
          <thead>
            <tr>
              {#each fields as f (f.key)}
                <th scope="col">{f.label}</th>
              {/each}
            </tr>
          </thead>
          <tbody>
            {#each records.slice(0, preview) as r, i (i)}
              <tr>
                {#each fields as f (f.key)}
                  <td class={f.required && !r[f.key] ? "is-missing" : undefined}>
                    {r[f.key] || "—"}
                  </td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
      {#if unmatched.length}
        <p id={`${uid}-err`} class="bless-csv__error" role="alert">
          {text.unmatched(unmatched.map((f) => f.label).join(", "))}
        </p>
      {:else if missing}
        <p class="bless-csv__warn">{text.missing(missing)}</p>
      {/if}
      <BlessButton disabled={!!unmatched.length || !good.length} onclick={() => onimport?.(good)}>
        {text.import(good.length)}
      </BlessButton>
    {/if}
  {/if}
</div>
