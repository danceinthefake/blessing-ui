<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  // types only: the library never loads marked itself, so an app that does not use this needs no marked
  import type { Token, Tokens } from "marked";

  import type { Snippet } from "svelte";
  import type { BlessLabelsFull } from "@blessing-ui/core/locales/types";

  export interface BlessMarkdownProps extends BlessExpressionOptions {
    /** the Markdown text */
    source: string;
    /** turns the text into tokens: pass `lexer` from marked (`import { lexer } from "marked"`) */
    lexer: (source: string) => Token[];
    /** the HTML level of a `#` heading; deeper ones follow, up to h6 */
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    variant?: "default" | "editorial";
    anchors?: boolean;
    callouts?: boolean;
    measure?: boolean;
    idPrefix?: string;
    code?: Snippet<[{ code: string; lang?: string }]>;
    image?: Snippet<[{ src: string; alt: string; title?: string }]>;
    oncheckbox?: (taskIndex: number, checked: boolean) => void;
    labels?: Partial<BlessLabelsFull["BlessMarkdownPreview"]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessMarkdown.css";

  import {
    indexMarkdownHeadings,
    safeMarkdownUrl,
    parseGfmCallout,
  } from "@blessing-ui/core/helpers/markdown";
  import { useLabelPack } from "../runes/useLabels.svelte";

  const icons = { note: "ⓘ", tip: "✧", important: "!", warning: "⚠", caution: "⊘" };
  const ENTITIES: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    "#39": "'",
  };

  function decode(t: string): string {
    return t.replace(/&(amp|lt|gt|quot|#39);/g, (_, e: string) => ENTITIES[e]!);
  }

  function collectTaskIds(tokens: readonly Token[] | undefined, map: Map<object, number>) {
    if (!tokens) return;
    for (const t of tokens) {
      if (t.type === "list") {
        const list = t as Tokens.List;
        for (const item of list.items) {
          if (item.task) map.set(item, map.size);
          collectTaskIds(item.tokens, map);
        }
      } else if (t.type === "table") {
        const tb = t as Tokens.Table;
        for (const c of tb.header) collectTaskIds(c.tokens, map);
        for (const r of tb.rows) for (const c of r) collectTaskIds(c.tokens, map);
      } else if ("tokens" in t && Array.isArray(t.tokens)) {
        collectTaskIds(t.tokens as Token[], map);
      }
    }
  }

  let {
    expression,
    expressionMotion,
    source,
    lexer,
    level = 2,
    variant = "default",
    anchors = false,
    callouts = true,
    measure = false,
    idPrefix = "",
    code,
    image,
    oncheckbox,
    labels,
    class: className = "",
    ...rest
  }: BlessMarkdownProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMarkdownPreview");
  const text = $derived({ anchor: (title: string) => `Link to ${title}`, ...pack(), ...labels });
  const link = useLink();
  const uid = $props.id();

  const parsed = $derived.by(() => {
    const tokens = lexer(source);
    const taskIds = new Map<object, number>();
    collectTaskIds(tokens, taskIds);
    return {
      tokens,
      taskIds,
      headings: anchors ? indexMarkdownHeadings(tokens, level, idPrefix) : undefined,
    };
  });
</script>

{#snippet renderTokens(
  tokens: Token[] | undefined,
)}{#if tokens}{#each tokens as t, i (i)}{@render renderToken(t)}{/each}{/if}{/snippet}

{#snippet renderListItems(items: Tokens.ListItem[])}{#each items as it, i (i)}{#if !it.task}<li>
        {@render renderTokens(it.tokens)}
      </li>{:else}{@const id = `${uid}-task-${parsed.taskIds.get(it) ?? i}`}
      <li class="bless-markdown__task">
        <input
          type="checkbox"
          checked={it.checked}
          disabled={!oncheckbox}
          onchange={(event) =>
            oncheckbox?.(parsed.taskIds.get(it) ?? i, event.currentTarget.checked)}
          aria-labelledby={id}
        /><span {id}>{@render renderTokens(it.tokens)}</span>
      </li>{/if}{/each}{/snippet}

{#snippet renderToken(t: Token)}{#if t.type === "heading"}{@const h =
      t as Tokens.Heading}{@const heading = parsed.headings?.get(h)}
    <svelte:element
      this={`h${Math.min(6, level + h.depth - 1)}`}
      class="bless-markdown__heading"
      id={heading?.id}
    >
      {@render renderTokens(h.tokens)}{#if heading}<a
          class="bless-markdown__anchor"
          href={safeMarkdownUrl("#" + heading.id)}
          aria-label={text.anchor(heading.label)}
        >
          #
        </a>{/if}
    </svelte:element>
  {:else if t.type === "paragraph"}{@const p = t as Tokens.Paragraph}
    <p>{@render renderTokens(p.tokens)}</p>
  {:else if t.type === "text"}{@const tx = t as Tokens.Text}{#if tx.tokens}{@render renderTokens(
        tx.tokens,
      )}{:else}{decode(tx.text)}{/if}
  {:else if t.type === "escape"}{@const esc = t as Tokens.Escape}{esc.text}
  {:else if t.type === "strong"}{@const st = t as Tokens.Strong}<strong>
      {@render renderTokens(st.tokens)}
    </strong>
  {:else if t.type === "em"}{@const em = t as Tokens.Em}<em>{@render renderTokens(em.tokens)}</em>
  {:else if t.type === "del"}{@const d = t as Tokens.Del}<del>{@render renderTokens(d.tokens)}</del>
  {:else if t.type === "codespan"}{@const cs = t as Tokens.Codespan}<code>{decode(cs.text)}</code>
  {:else if t.type === "br"}<br />
  {:else if t.type === "hr"}<hr />
  {:else if t.type === "code"}{@const cd = t as Tokens.Code}{#if code}{@render code({
        code: cd.text,
        lang: cd.lang,
      })}{:else}<pre><code class={cd.lang ? `language-${cd.lang}` : undefined}>{cd.text}</code
        ></pre>{/if}
  {:else if t.type === "blockquote"}{@const bq = t as Tokens.Blockquote}{@const alert =
      callouts && parseGfmCallout(bq)}
    {#if alert}
      {@const title = String(text[alert.kind] ?? alert.title)}
      <div
        role="note"
        aria-label={title}
        class={`bless-markdown__callout bless-markdown__callout--${alert.kind}`}
      >
        <strong><span aria-hidden="true">{icons[alert.kind]}</span> {title}</strong>
        {@render renderTokens(alert.bodyTokens as Token[])}
      </div>
    {:else}
      <blockquote>{@render renderTokens(bq.tokens)}</blockquote>
    {/if}
  {:else if t.type === "list"}{@const l = t as Tokens.List}{#if l.ordered}<ol
        start={l.start !== 1 && l.start !== "" ? Number(l.start) : undefined}
      >
        {@render renderListItems(l.items)}
      </ol>{:else}<ul>{@render renderListItems(l.items)}</ul>{/if}
  {:else if t.type === "link"}{@const lk = t as Tokens.Link}{@const href = safeMarkdownUrl(
      lk.href,
    )}{#if !href}<span>{@render renderTokens(lk.tokens)}</span>{:else}{@const tag = link(
        href,
        /^(https?:)?\/\//i.test(href),
      )}{#if typeof tag.is === "string"}<svelte:element
          this={tag.is}
          {...tag.attrs}
          title={lk.title ?? undefined}
        >
          {@render renderTokens(lk.tokens)}
        </svelte:element>{:else}{@const Tag = tag.is}<Tag
          {...tag.attrs}
          title={lk.title ?? undefined}
        >
          {@render renderTokens(lk.tokens)}
        </Tag>{/if}{/if}
  {:else if t.type === "image"}{@const img = t as Tokens.Image}{@const src = safeMarkdownUrl(
      img.href,
    )}{#if src && image}{@render image({
        src,
        alt: img.text,
        title: img.title ?? undefined,
      })}{:else if src}<img
        {src}
        alt={img.text}
        title={img.title ?? undefined}
        loading="lazy"
      />{:else}{img.text}{/if}
  {:else if t.type === "table"}{@const tb = t as Tokens.Table}
    <div class="bless-markdown__table">
      <table>
        <thead>
          <tr>
            {#each tb.header as c, i (i)}<th style={c.align ? `text-align: ${c.align}` : undefined}>
                {@render renderTokens(c.tokens)}
              </th>{/each}
          </tr>
        </thead><tbody>
          {#each tb.rows as r, ri (ri)}<tr>
              {#each r as c, ci (ci)}<td style={c.align ? `text-align: ${c.align}` : undefined}>
                  {@render renderTokens(c.tokens)}
                </td>{/each}
            </tr>{/each}
        </tbody>
      </table>
    </div>
  {:else if t.type === "space" || t.type === "def" || t.type === "checkbox"}{:else}{"text" in t &&
    typeof t.text === "string"
      ? t.text
      : t.raw}{/if}{/snippet}

<div
  class={[
    "bless-markdown",
    variant === "editorial" && "bless-markdown--editorial",
    measure && "bless-markdown--measure",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {@render renderTokens(parsed.tokens)}
</div>
