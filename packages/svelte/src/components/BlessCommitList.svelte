<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCommit {
    sha: string;
    /** the first line of the message */
    title: string;
    author: string;
    /** milliseconds since 1970 or an ISO date */
    time: number | string;
    added?: number;
    removed?: number;
    url?: string;
  }

  export interface BlessCommitListLabels {
    day: (date: string) => string;
    changes: (added: number, removed: number) => string;
    copy: string;
    copied: string;
  }

  export interface BlessCommitListProps extends BlessExpressionOptions {
    commits: BlessCommit[];
    locale?: string;
    /** an IANA time zone for the days; set it when you render on a server */
    timeZone?: string;
    labels?: Partial<BlessCommitListLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessCopyButton from "./BlessCopyButton.svelte";
  import "@blessing-ui/core/styles/components/BlessCommitList.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    commits,
    locale = "en",
    timeZone,
    labels,
    class: className = "",
    ...rest
  }: BlessCommitListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCommitList");
  const text = $derived<BlessCommitListLabels>({
    day: (d: string) => `Commits on ${d}`,
    changes: (a: number, r: number) => `${a} lines added, ${r} lines removed`,
    copy: "Copy",
    copied: "Copied",
    ...(pack() as Partial<BlessCommitListLabels>),
    ...labels,
  });

  const dayFmt = $derived(new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone }));
  const timeFmt = $derived(
    new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone }),
  );
  const days = $derived.by(() => {
    const m = new Map<string, BlessCommit[]>();
    for (const c of [...commits].sort((a, b) => +new Date(b.time) - +new Date(a.time))) {
      const k = dayFmt.format(new Date(c.time));
      m.set(k, [...(m.get(k) ?? []), c]);
    }
    return [...m];
  });
  const num = $derived(new Intl.NumberFormat(locale));
</script>

<div
  class={["bless-commits", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each days as [day, list] (day)}
    <section aria-label={text.day(day)}>
      <div class="bless-commits__day" aria-hidden="true">{text.day(day)}</div>
      <ol class="bless-stagger bless-commits__list" role="list">
        {#each list as c (c.sha)}
          <li>
            <div class="bless-commits__row">
              <BlessAvatar name={c.author} size="sm" />
              <span class="bless-commits__main">
                {#if c.url}
                  <a href={c.url} class="bless-commits__title">{c.title}</a>
                {:else}
                  <span class="bless-commits__title">{c.title}</span>
                {/if}
                <span class="bless-commits__meta">
                  {c.author} · {timeFmt.format(new Date(c.time))}
                </span>
              </span>
              {#if c.added != null || c.removed != null}
                <span class="bless-commits__diff">
                  <span aria-hidden="true" class="is-add">+{num.format(c.added ?? 0)}</span>
                  <span aria-hidden="true" class="is-del">−{num.format(c.removed ?? 0)}</span>
                  <span class="bless-sr">{text.changes(c.added ?? 0, c.removed ?? 0)}</span>
                </span>
              {/if}
              <span class="bless-commits__sha">
                <code>{c.sha.slice(0, 7)}</code>
                <BlessCopyButton value={c.sha} size="sm" variant="ghost">
                  {#snippet children({ copied })}
                    {copied ? text.copied : text.copy}
                    <span class="bless-sr">{` ${c.sha.slice(0, 7)}`}</span>
                  {/snippet}
                </BlessCopyButton>
              </span>
            </div>
          </li>
        {/each}
      </ol>
    </section>
  {/each}
</div>
