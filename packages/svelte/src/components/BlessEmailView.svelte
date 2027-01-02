<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMailbox {
    name: string;
    email: string;
  }

  export interface BlessEmailAttachment {
    name: string;
    description?: string;
    href?: string;
  }

  export interface BlessEmailViewLabels {
    to: string;
    cc: string;
    details: string;
    attachments: (count: number) => string;
  }

  export interface BlessEmailViewProps extends BlessExpressionOptions {
    subject: string;
    from: BlessMailbox & { avatar?: string };
    to: BlessMailbox[];
    cc?: BlessMailbox[];
    date: string;
    body?: string;
    attachments?: BlessEmailAttachment[];
    labels?: Partial<BlessEmailViewLabels>;
    class?: string;
    children?: Snippet;
    actions?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAttachment from "./BlessAttachment.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessEmailView.css";

  let {
    expression,
    expressionMotion,
    subject,
    from,
    to,
    cc,
    date,
    body,
    attachments,
    labels,
    class: className = "",
    children,
    actions,
    ...rest
  }: BlessEmailViewProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEmailView");
  const text = $derived<BlessEmailViewLabels>({
    to: "to",
    cc: "cc",
    details: "Show the addresses",
    attachments: (n: number) => (n === 1 ? "1 attachment" : `${n} attachments`),
    ...(pack() as Partial<BlessEmailViewLabels>),
    ...labels,
  });

  let open = $state(false);

  const names = (list: BlessMailbox[]) => list.map((m) => m.name).join(", ");
  const full = (list: BlessMailbox[]) => list.map((m) => `${m.name} <${m.email}>`).join(", ");
  const recipients = $derived.by(() => {
    const list = (l: BlessMailbox[]) => (open ? full(l) : names(l));
    const parts = [`${text.to} ${list(to)}`];
    if (cc?.length) parts.push(`${text.cc} ${list(cc)}`);
    return parts.join(", ");
  });
  let subjectEl = $state<HTMLElement>();

  export function focus() {
    subjectEl?.setAttribute("tabindex", "-1");
    subjectEl?.focus();
  }

  const paragraphs = $derived(
    (body ?? "")
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean),
  );
</script>

<article
  class={["bless-email", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <h2 bind:this={subjectEl} class="bless-email__subject">{subject}</h2>
  <header class="bless-email__head">
    <BlessAvatar name={from.name} src={from.avatar} alt="" size="md" />
    <div class="bless-email__people">
      <div class="bless-email__from">
        <strong>{from.name}</strong>
        <span class="bless-email__address">&lt;{from.email}&gt;</span>
      </div>
      <div class="bless-email__to">
        {recipients}
        <button
          type="button"
          class="bless-hit bless-email__more"
          aria-expanded={open}
          aria-label={text.details}
          title={text.details}
          onclick={() => (open = !open)}
        >
          ▾
        </button>
      </div>
    </div>
    <time class="bless-email__date">{date}</time>
  </header>
  <div class="bless-email__body">
    {#if children}
      {@render children()}
    {:else}
      {#each paragraphs as p, i (i)}
        <p>{p}</p>
      {/each}
    {/if}
  </div>
  {#if attachments?.length}
    <section class="bless-email__files" aria-label={text.attachments(attachments.length)}>
      <p class="bless-email__count">{text.attachments(attachments.length)}</p>
      <div class="bless-email__grid">
        {#each attachments as a (a.name)}
          <BlessAttachment name={a.name} description={a.description} href={a.href} size="sm" />
        {/each}
      </div>
    </section>
  {/if}
  {#if actions}
    <footer class="bless-email__actions">{@render actions()}</footer>
  {/if}
</article>
