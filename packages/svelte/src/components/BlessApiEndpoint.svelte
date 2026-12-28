<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessApiParam {
    name: string;
    in: "path" | "query" | "header" | "body";
    type: string;
    required?: boolean;
    description?: string;
  }
  export interface BlessApiResponse {
    status: number;
    description?: string;
    /** an example body, often JSON */
    body?: string;
  }

  export interface BlessApiEndpointLabels {
    params: string;
    name: string;
    type: string;
    where: string;
    required: string;
    optional: string;
    example: string;
    responses: string;
  }

  export interface BlessApiEndpointProps extends BlessExpressionOptions {
    method: string;
    /** with path parameters in braces, for example /orders/{id} */
    path: string;
    summary?: string;
    description?: string;
    params?: BlessApiParam[];
    /** an example request, for example a curl command */
    example?: string;
    exampleLang?: string;
    responses?: BlessApiResponse[];
    labels?: Partial<BlessApiEndpointLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessCodeBlock from "./BlessCodeBlock.svelte";
  import BlessTabs from "./BlessTabs.svelte";
  import "@blessing-ui/core/styles/components/BlessApiEndpoint.css";

  let {
    expression,
    expressionMotion,
    method,
    path,
    summary,
    description,
    params,
    example,
    exampleLang,
    responses,
    labels,
    class: className = "",
    ...rest
  }: BlessApiEndpointProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessApiEndpoint");
  const text = $derived<BlessApiEndpointLabels>({
    params: "Parameters",
    name: "Name",
    type: "Type",
    where: "In",
    required: "required",
    optional: "optional",
    example: "Example request",
    responses: "Responses",
    ...(pack() as Partial<BlessApiEndpointLabels>),
    ...labels,
  });

  const m = $derived(method.toUpperCase());
  const parts = $derived(
    path
      .split(/(\{[^}]+\})/)
      .filter(Boolean)
      .map((p) => ({ p, param: p.startsWith("{") })),
  );
  const tabs = $derived(
    (responses ?? []).map((r) => ({ value: String(r.status), label: String(r.status) })),
  );
  let tab = $state("");

  $effect(() => {
    if (!tab && tabs[0]) tab = tabs[0].value;
  });
</script>

<section
  class={["bless-api", className].filter(Boolean).join(" ")}
  aria-label={`${m} ${path}`}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-api__head">
    <span class={["bless-api__method", `is-${m.toLowerCase()}`].join(" ")}>{m}</span>
    <h3 class="bless-api__path">
      <code>
        {#each parts as x, i (i)}
          {#if x.param}
            <span class="bless-api__param">{x.p}</span>
          {:else}
            {x.p}
          {/if}
        {/each}
      </code>
    </h3>
  </header>
  {#if summary}
    <div class="bless-api__summary">{summary}</div>
  {/if}
  {#if description}
    <div class="bless-api__text">{description}</div>
  {/if}
  {#if params?.length}
    <div class="bless-api__part">
      <div class="bless-api__label">{text.params}</div>
      <table class="bless-api__table">
        <thead>
          <tr>
            <th scope="col">{text.name}</th>
            <th scope="col">{text.where}</th>
            <th scope="col">{text.type}</th>
          </tr>
        </thead>
        <tbody>
          {#each params as p (`${p.in}:${p.name}`)}
            <tr>
              <th scope="row">
                <code>{p.name}</code><span
                  class={["bless-api__need", p.required ? "is-required" : ""]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {p.required ? text.required : text.optional}
                </span>
                {#if p.description}
                  <span class="bless-api__desc">{p.description}</span>
                {/if}
              </th>
              <td>{p.in}</td>
              <td><code>{p.type}</code></td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
  {#if example}
    <div class="bless-api__part">
      <div class="bless-api__label">{text.example}</div>
      <BlessCodeBlock code={example} lang={exampleLang ?? "sh"} label={text.example} copy />
    </div>
  {/if}
  {#if responses?.length}
    <div class="bless-api__part">
      <div class="bless-api__label">{text.responses}</div>
      <BlessTabs bind:value={tab} {tabs} label={text.responses}>
        {#snippet children({ tab: t })}
          {#each responses as r (r.status)}
            {#if String(r.status) === t.value}
              <div class="bless-api__response">
                {#if r.description}
                  <div>{r.description}</div>
                {/if}
                {#if r.body}
                  <BlessCodeBlock code={r.body} lang="json" label={`${r.status}`} />
                {/if}
              </div>
            {/if}
          {/each}
        {/snippet}
      </BlessTabs>
    </div>
  {/if}
</section>
