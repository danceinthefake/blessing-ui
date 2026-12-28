<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessGrid,
    BlessLanguageSwitcher,
    BlessLink,
    BlessNewsletterSignup,
    BlessSeparator,
    BlessText,
  } from "blessing-ui";
  import { mockFooterApi as api } from "./api";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const columns = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Changelog", href: "#changelog" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Docs", href: "#docs" },
        { label: "Blog", href: "#blog" },
        { label: "Help center", href: "#help" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "Careers", href: "#careers" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ];
  const legal = [
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
    { label: "Cookies", href: "#cookies" },
  ];
  const year = new Date().getFullYear();
  // each name in its own language. On a change, load the words and set lang on <html>
  const languages = [
    { code: "en", label: "English" },
    { code: "id", label: "Bahasa Indonesia" },
  ];
  let lang = $state("en");

  let email = $state("");
  let status = $state<"idle" | "loading" | "done">("idle");
  let error = $state<string>();
  async function subscribe(address: string) {
    status = "loading";
    error = undefined;
    try {
      await api.subscribe(address);
      status = "done";
    } catch (e) {
      error = (e as Error).message;
      status = "idle";
    }
  }
</script>

<footer class="site-footer">
  <div class="site-footer__top">
    <div class="site-footer__about">
      <a href="#top" class="site-footer__brand">Blessing</a>
      <BlessText as="p" size="sm" muted>
        Quiet parts for loud stories. One letter a month.
      </BlessText>
      <BlessNewsletterSignup
        bind:email
        {status}
        {error}
        privacyHref="#privacy"
        onsubscribe={subscribe}
      />
    </div>
    <BlessGrid as="nav" aria-label="Footer" columns={3} min="8rem" gap={6}>
      {#each columns as c (c.title)}
        <div>
          <BlessText as="h2" size="sm" weight="bold">{c.title}</BlessText>
          <ul role="list" class="site-footer__list">
            {#each c.links as l (l.label)}
              <li><BlessLink href={l.href} muted>{l.label}</BlessLink></li>
            {/each}
          </ul>
        </div>
      {/each}
    </BlessGrid>
  </div>
  <BlessSeparator />
  <div class="site-footer__bottom">
    <BlessText size="xs" muted>© {year} Blessing Studio</BlessText>
    <ul role="list" class="site-footer__legal">
      {#each legal as l (l.label)}
        <li><BlessLink href={l.href} muted>{l.label}</BlessLink></li>
      {/each}
    </ul>
    <BlessLanguageSwitcher bind:value={lang} {languages} />
  </div>
</footer>

<style>
  .site-footer {
    padding: var(--bless-space-8) var(--bless-space-6) var(--bless-space-6);
    border-top: 1px solid var(--bless-color-border);
    background: var(--bless-color-bg);
  }
  .site-footer__top {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    gap: var(--bless-space-8);
    margin-bottom: var(--bless-space-8);
  }
  .site-footer__brand {
    display: inline-block;
    margin-bottom: var(--bless-space-2);
    font-size: var(--bless-text-lg);
    font-weight: var(--bless-font-weight-bold);
    color: var(--bless-color-text);
    text-decoration: none;
  }
  .site-footer__list,
  .site-footer__legal {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--bless-text-sm);
  }
  .site-footer__list li {
    padding: var(--bless-space-1) 0;
  }
  .site-footer__bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--bless-space-3);
    padding-top: var(--bless-space-4);
  }
  .site-footer__legal {
    display: flex;
    gap: var(--bless-space-4);
    font-size: var(--bless-text-xs);
  }
  @media (max-width: 720px) {
    .site-footer {
      padding-inline: var(--bless-space-4);
    }
    .site-footer__top {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
