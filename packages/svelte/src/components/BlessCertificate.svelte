<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCertificateLabels {
    title: string;
    given: string;
    completed: string;
    on: (date: string) => string;
    code: (code: string) => string;
    verify: string;
  }

  export interface BlessCertificateProps extends BlessExpressionOptions {
    /** the person who gets the certificate */
    name: string;
    course: string;
    /** the date of completion as text */
    date: string;
    issuer: string;
    signer?: string;
    signerRole?: string;
    /** a code that a reader can look up to make sure that the certificate is real */
    code?: string;
    verifyUrl?: string;
    labels?: Partial<BlessCertificateLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessCertificate.css";

  let {
    expression,
    expressionMotion,
    name,
    course,
    date,
    issuer,
    signer,
    signerRole,
    code,
    verifyUrl,
    labels,
    class: className = "",
    ...rest
  }: BlessCertificateProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCertificate");
  const text = $derived<BlessCertificateLabels>({
    title: "Certificate of completion",
    given: "This certificate goes to",
    completed: "for the completion of",
    on: (d: string) => `on ${d}`,
    code: (c: string) => `Certificate ID ${c}`,
    verify: "Make sure that it is real at",
    ...(pack() as Partial<BlessCertificateLabels>),
    ...labels,
  });
</script>

<article
  class={["bless-cert", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-cert__frame">
    <div class="bless-cert__issuer">{issuer}</div>
    <h2 class="bless-cert__title">{text.title}</h2>
    <div class="bless-cert__line">{text.given}</div>
    <div class="bless-cert__name">{name}</div>
    <div class="bless-cert__line">{text.completed}</div>
    <div class="bless-cert__course">{course}</div>
    <div class="bless-cert__line">{text.on(date)}</div>
    <footer class="bless-cert__foot">
      {#if signer}
        <div class="bless-cert__sign">
          <span class="bless-cert__signer">{signer}</span>
          {#if signerRole}
            <span>{signerRole}</span>
          {/if}
        </div>
      {/if}
      {#if code}
        <div class="bless-cert__code">
          <span>{text.code(code)}</span>
          {#if verifyUrl}
            <span>{text.verify} {verifyUrl}</span>
          {/if}
        </div>
      {/if}
    </footer>
  </div>
</article>
