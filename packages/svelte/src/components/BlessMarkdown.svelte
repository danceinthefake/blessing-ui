<script module lang="ts">
  // types only: the library never loads marked itself, so an app that does not use this needs no marked
  import type { Token, Tokens } from "marked";

  export interface BlessMarkdownProps {
    /** the Markdown text */
    source: string;
    /** turns the text into tokens: pass `lexer` from marked (`import { lexer } from "marked"`) */
    lexer: (source: string) => Token[];
    /** the HTML level of a `#` heading; deeper ones follow, up to h6 */
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessMarkdown.css";

  // Only these schemes may be a link or an image source. A relative path has no scheme. Control
  // characters and spaces are removed first, so "java\tscript:" is caught too.
  const SAFE = /^(https?|mailto|tel):/i;
  const ENTITIES: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    "#39": "'",
  };

  function safeUrl(url: string): string | undefined {
    const bare = url.replace(/[\u0000- \u007f]/g, "");
    return !/^[a-z][a-z0-9+.-]*:/i.test(bare) || SAFE.test(bare) ? url : undefined;
  }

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
    source,
    lexer,
    level = 2,
    class: className = "",
    ...rest
  }: BlessMarkdownProps = $props();

  const link = useLink();
  const uid = $props.id();

  const parsed = $derived.by(() => {
    const tokens = lexer(source);
    const taskIds = new Map<object, number>();
    collectTaskIds(tokens, taskIds);
    return { tokens, taskIds };
  });
</script>

{#snippet renderTokens(tokens: Token[] | undefined)}{#if tokens}{#each tokens as t, i (i)}{@render renderToken(t)}{/each}{/if}{/snippet}

{#snippet renderListItems(items: Tokens.ListItem[])}{#each items as it, i (i)}{#if !it.task}<li>{@render renderTokens(it.tokens)}</li>{:else}{@const id = `${uid}-task-${parsed.taskIds.get(it) ?? i}`}<li class="bless-markdown__task"><input type="checkbox" checked={it.checked} disabled aria-labelledby={id} /><span {id}>{@render renderTokens(it.tokens)}</span></li>{/if}{/each}{/snippet}

{#snippet renderToken(t: Token)}{#if t.type === "heading"}{@const h = t as Tokens.Heading}<svelte:element this={`h${Math.min(6, level + h.depth - 1)}`}>{@render renderTokens(h.tokens)}</svelte:element>{:else if t.type === "paragraph"}{@const p = t as Tokens.Paragraph}<p>{@render renderTokens(p.tokens)}</p>{:else if t.type === "text"}{@const tx = t as Tokens.Text}{#if tx.tokens}{@render renderTokens(tx.tokens)}{:else}{decode(tx.text)}{/if}{:else if t.type === "escape"}{@const esc = t as Tokens.Escape}{esc.text}{:else if t.type === "strong"}{@const st = t as Tokens.Strong}<strong>{@render renderTokens(st.tokens)}</strong>{:else if t.type === "em"}{@const em = t as Tokens.Em}<em>{@render renderTokens(em.tokens)}</em>{:else if t.type === "del"}{@const d = t as Tokens.Del}<del>{@render renderTokens(d.tokens)}</del>{:else if t.type === "codespan"}{@const cs = t as Tokens.Codespan}<code>{decode(cs.text)}</code>{:else if t.type === "br"}<br />{:else if t.type === "hr"}<hr />{:else if t.type === "code"}{@const cd = t as Tokens.Code}<pre><code class={cd.lang ? `language-${cd.lang}` : undefined}>{cd.text}</code></pre>{:else if t.type === "blockquote"}{@const bq = t as Tokens.Blockquote}<blockquote>{@render renderTokens(bq.tokens)}</blockquote>{:else if t.type === "list"}{@const l = t as Tokens.List}{#if l.ordered}<ol start={l.start !== 1 && l.start !== "" ? Number(l.start) : undefined}>{@render renderListItems(l.items)}</ol>{:else}<ul>{@render renderListItems(l.items)}</ul>{/if}{:else if t.type === "link"}{@const lk = t as Tokens.Link}{@const href = safeUrl(lk.href)}{#if !href}<span>{@render renderTokens(lk.tokens)}</span>{:else}{@const tag = link(href, /^(https?:)?\/\//i.test(href))}{#if typeof tag.is === "string"}<svelte:element this={tag.is} {...tag.attrs} title={lk.title ?? undefined}>{@render renderTokens(lk.tokens)}</svelte:element>{:else}{@const Tag = tag.is}<Tag {...tag.attrs} title={lk.title ?? undefined}>{@render renderTokens(lk.tokens)}</Tag>{/if}{/if}{:else if t.type === "image"}{@const img = t as Tokens.Image}{@const src = safeUrl(img.href)}{#if src}<img {src} alt={img.text} title={img.title ?? undefined} loading="lazy" />{:else}{img.text}{/if}{:else if t.type === "table"}{@const tb = t as Tokens.Table}<div class="bless-markdown__table"><table><thead><tr>{#each tb.header as c, i (i)}<th style={c.align ? `text-align: ${c.align}` : undefined}>{@render renderTokens(c.tokens)}</th>{/each}</tr></thead><tbody>{#each tb.rows as r, ri (ri)}<tr>{#each r as c, ci (ci)}<td style={c.align ? `text-align: ${c.align}` : undefined}>{@render renderTokens(c.tokens)}</td>{/each}</tr>{/each}</tbody></table></div>{:else if t.type === "space" || t.type === "def" || t.type === "checkbox"}{:else}{"text" in t && typeof t.text === "string" ? t.text : t.raw}{/if}{/snippet}

<div class={["bless-markdown", className].filter(Boolean).join(" ")} {...rest}>
  {@render renderTokens(parsed.tokens)}
</div>
