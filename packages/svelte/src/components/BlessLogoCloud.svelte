<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLogo {
    /** the name of the company; it is the alt text of the logo */
    name: string;
    src: string;
    href?: string;
  }

  export interface BlessLogoCloudProps extends BlessExpressionOptions {
    logos: BlessLogo[];
    /** a short line on top, for example "Trusted by 2,000 studios" */
    title?: string;
    /** show the logos in gray until the pointer is on them */
    mono?: boolean;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessLogoCloud.css";

  let {
    expression,
    expressionMotion,
    logos,
    title,
    mono = true,
    class: className = "",
    ...rest
  }: BlessLogoCloudProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<section
  class={["bless-logos", mono ? "is-mono" : "", className].filter(Boolean).join(" ")}
  aria-label={title}
  {...rest}
  {...expressionFrame()}
>
  {#if title}
    <div class="bless-logos__title">{title}</div>
  {/if}
  <ul class="bless-stagger bless-logos__list" role="list">
    {#each logos as l (l.name)}
      <li>
        {#if l.href}
          <a href={l.href} class="bless-logos__item">
            <img src={l.src} alt={l.name} loading="lazy" />
          </a>
        {:else}
          <span class="bless-logos__item">
            <img src={l.src} alt={l.name} loading="lazy" />
          </span>
        {/if}
      </li>
    {/each}
  </ul>
</section>
