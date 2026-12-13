<script module lang="ts">
  export interface BlessLogo {
    /** the name of the company; it is the alt text of the logo */
    name: string;
    src: string;
    href?: string;
  }

  export interface BlessLogoCloudProps {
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
  import "@blessing-ui/core/styles/components/BlessLogoCloud.css";

  let {
    logos,
    title,
    mono = true,
    class: className = "",
    ...rest
  }: BlessLogoCloudProps = $props();
</script>

<section
  class={["bless-logos", mono ? "is-mono" : "", className].filter(Boolean).join(" ")}
  aria-label={title}
  {...rest}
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
