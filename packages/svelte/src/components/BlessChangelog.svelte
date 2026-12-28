<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessChangeType =
    "added" | "changed" | "deprecated" | "removed" | "fixed" | "security";

  export interface BlessRelease {
    version: string;
    /** `YYYY-MM-DD` */
    date?: string;
    /** a short name for the release, after the version */
    title?: string;
    changes: { type: BlessChangeType; text: string }[];
  }

  export interface BlessChangelogProps extends BlessExpressionOptions {
    /** newest first */
    releases: BlessRelease[];
    /** the heading level of each release, to fit the page */
    level?: 2 | 3 | 4 | 5;
    locale?: string;
    labels?: Partial<Record<BlessChangeType, string>>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fromISO } from "@blessing-ui/core/utils/date";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessChangelog.css";

  // the groups in the order of Keep a Changelog
  const ORDER: BlessChangeType[] = [
    "added",
    "changed",
    "deprecated",
    "removed",
    "fixed",
    "security",
  ];

  let {
    expression,
    expressionMotion,
    releases,
    level = 3,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessChangelogProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessChangelog");
  const text = $derived<Record<BlessChangeType, string>>({
    added: "Added",
    changed: "Changed",
    deprecated: "Deprecated",
    removed: "Removed",
    fixed: "Fixed",
    security: "Security",
    ...(pack() as Partial<Record<BlessChangeType, string>>),
    ...labels,
  });

  const dateText = $derived(
    new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }),
  );

  function groups(release: BlessRelease) {
    return ORDER.map((type) => ({
      type,
      items: release.changes.filter((c) => c.type === type),
    })).filter((g) => g.items.length > 0);
  }
</script>

<div
  class={["bless-changelog", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each releases as r (r.version)}
    <article class="bless-changelog__release">
      <header class="bless-changelog__head">
        <svelte:element this={`h${level}`} class="bless-changelog__version">
          {r.version}{#if r.title}{" · "}{r.title}{/if}
        </svelte:element>
        {#if r.date}
          <time class="bless-changelog__date" datetime={r.date}>
            {dateText.format(fromISO(r.date))}
          </time>
        {/if}
      </header>
      {#each groups(r) as g (g.type)}
        <section class="bless-changelog__group">
          <span class={`bless-changelog__type bless-changelog__type--${g.type}`}>
            {text[g.type]}
          </span>
          <ul class="bless-stagger bless-changelog__list">
            {#each g.items as c, i (i)}
              <li>{c.text}</li>
            {/each}
          </ul>
        </section>
      {/each}
    </article>
  {/each}
</div>
