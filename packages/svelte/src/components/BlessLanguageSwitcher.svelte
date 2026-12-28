<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLanguage {
    /** a BCP 47 tag, for example "id" or "pt-BR" */
    code: string;
    /** the name of the language in itself */
    label: string;
  }

  export interface BlessLanguageSwitcherLabels {
    label: string;
  }

  export interface BlessLanguageSwitcherProps extends BlessExpressionOptions {
    languages: BlessLanguage[];
    /** the page in each language: the switcher becomes a list of links */
    href?: (code: string) => string;
    value?: string;
    labels?: Partial<BlessLanguageSwitcherLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessLanguageSwitcher.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    languages,
    href,
    value = $bindable<string>(),
    labels,
    class: className = "",
    ...rest
  }: BlessLanguageSwitcherProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const link = useLink();
  const pack = useLabelPack("BlessLanguageSwitcher");
  const text = $derived<BlessLanguageSwitcherLabels>({
    label: "Language",
    ...(pack() as Partial<BlessLanguageSwitcherLabels>),
    ...labels,
  });

  function tag(code: string) {
    return href ? link(href(code)) : { is: "span" as const, attrs: {} };
  }
</script>

{#if href}
  <nav
    class={["bless-lang", "bless-lang--links", className].filter(Boolean).join(" ")}
    aria-label={text.label}
    {...rest}
    {...expressionFrame()}
  >
    <ul role="list">
      {#each languages as l (l.code)}
        {@const t = tag(l.code)}
        <li>
          {#if typeof t.is === "string"}
            <svelte:element
              this={t.is}
              {...t.attrs}
              class={["bless-lang__link", l.code === value ? "is-current" : ""]
                .filter(Boolean)
                .join(" ")}
              lang={l.code}
              aria-current={l.code === value ? "true" : undefined}
              onclick={() => (value = l.code)}
            >
              {l.label}
            </svelte:element>
          {:else}
            {@const Tag = t.is}
            <Tag
              {...t.attrs}
              class={["bless-lang__link", l.code === value ? "is-current" : ""]
                .filter(Boolean)
                .join(" ")}
              lang={l.code}
              hreflang={l.code}
              aria-current={l.code === value ? "true" : undefined}
              onclick={() => (value = l.code)}
            >
              {l.label}
            </Tag>
          {/if}
        </li>
      {/each}
    </ul>
  </nav>
{:else}
  <label
    class={["bless-lang", className].filter(Boolean).join(" ")}
    {...rest}
    {...expressionFrame()}
  >
    <svg class="bless-lang__icon" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M1.5 8h13M8 1.5c-2.2 2.4-2.2 10.6 0 13M8 1.5c2.2 2.4 2.2 10.6 0 13" />
    </svg>
    <span class="bless-sr">{text.label}</span>
    <select bind:value class="bless-lang__select" lang={value}>
      {#each languages as l (l.code)}
        <option value={l.code} lang={l.code}>{l.label}</option>
      {/each}
    </select>
  </label>
{/if}
