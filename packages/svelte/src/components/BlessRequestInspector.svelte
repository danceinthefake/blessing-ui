<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessHttpMessage {
    headers?: Record<string, string>;
    body?: string;
  }

  export interface BlessRequestInspectorLabels {
    headers: string;
    request: string;
    response: string;
    requestHeaders: string;
    responseHeaders: string;
    noBody: string;
    ok: string;
    redirect: string;
    clientError: string;
    serverError: string;
  }

  export interface BlessRequestInspectorProps extends BlessExpressionOptions {
    method: string;
    url: string;
    status: number;
    statusText?: string;
    duration?: number;
    size?: number;
    request?: BlessHttpMessage;
    response?: BlessHttpMessage;
    locale?: string;
    labels?: Partial<BlessRequestInspectorLabels>;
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
  import "@blessing-ui/core/styles/components/BlessRequestInspector.css";

  let {
    expression,
    expressionMotion,
    method,
    url,
    status,
    statusText,
    duration,
    size,
    request,
    response,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessRequestInspectorProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRequestInspector");
  const text = $derived<BlessRequestInspectorLabels>({
    headers: "Headers",
    request: "Request body",
    response: "Response body",
    requestHeaders: "Request headers",
    responseHeaders: "Response headers",
    noBody: "No body.",
    ok: "success",
    redirect: "redirect",
    clientError: "client error",
    serverError: "server error",
    ...(pack() as Partial<BlessRequestInspectorLabels>),
    ...labels,
  });

  const kind = $derived(
    status >= 500
      ? "serverError"
      : status >= 400
        ? "clientError"
        : status >= 300
          ? "redirect"
          : "ok",
  );
  const tabs = $derived([
    { value: "headers", label: text.headers },
    { value: "request", label: text.request },
    { value: "response", label: text.response },
  ]);
  let tab = $state("response");

  function pretty(b?: string) {
    if (!b) return { code: "", lang: "text" };
    try {
      return { code: JSON.stringify(JSON.parse(b), null, 2), lang: "json" };
    } catch {
      return { code: b, lang: "text" };
    }
  }

  const ms = $derived(new Intl.NumberFormat(locale, { style: "unit", unit: "millisecond" }));
  const kb = $derived(
    new Intl.NumberFormat(locale, { style: "unit", unit: "kilobyte", maximumFractionDigits: 1 }),
  );
</script>

<div
  class={["bless-inspect", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-inspect__line">
    <span class="bless-inspect__method">{method.toUpperCase()}</span>
    <code class="bless-inspect__url">{url}</code>
  </div>
  <div class="bless-inspect__facts">
    <span class={["bless-inspect__status", `is-${kind}`].join(" ")}>
      {status}
      {statusText} <span class="bless-inspect__kind">({text[kind]})</span>
    </span>
    {#if duration != null}<span>{ms.format(Math.round(duration))}</span>{/if}
    {#if size != null}<span>{kb.format(size / 1000)}</span>{/if}
  </div>
  <BlessTabs bind:value={tab} {tabs}>
    {#snippet children({ tab: t })}
      {#if t.value === "headers"}
        <div class="bless-inspect__headers">
          {#each [[text.requestHeaders, request?.headers], [text.responseHeaders, response?.headers]] as pair (pair[0])}
            <div class="bless-inspect__label">{pair[0]}</div>
            <dl>
              {#each Object.entries(pair[1] ?? {}) as [k, v] (k)}
                <div>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              {/each}
            </dl>
          {/each}
        </div>
      {:else}
        {@const b = pretty(t.value === "request" ? request?.body : response?.body)}
        {#if b.code}
          <BlessCodeBlock code={b.code} lang={b.lang} label={t.label} copy />
        {:else}
          <div class="bless-inspect__empty">{text.noBody}</div>
        {/if}
      {/if}
    {/snippet}
  </BlessTabs>
</div>
