<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessButton,
    BlessNavigationMenu,
    BlessSheet,
    BlessThemeToggle,
    type BlessNavMenuItem,
  } from "blessing-ui";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let open = $state(false);
  const links: BlessNavMenuItem[] = [
    { label: "Home", href: "#", active: true },
    {
      label: "Product",
      items: [
        { label: "Features", href: "#features", description: "What it does, screen by screen." },
        {
          label: "Pricing",
          href: "#pricing",
          description: "Three plans, billed monthly or yearly.",
        },
        { label: "Changelog", href: "#changelog", description: "What changed in each release." },
      ],
    },
    { label: "Docs", href: "#docs" },
    { label: "Blog", href: "#blog" },
  ];
</script>

<header class="site-header">
  <a href="#top" class="site-header__brand">Blessing</a>
  <BlessNavigationMenu items={links} class="site-header__nav" />
  <div class="site-header__actions">
    <BlessThemeToggle />
    <BlessButton href="#signin" variant="outline" size="sm" class="site-header__wide">
      Sign in
    </BlessButton>
    <BlessButton
      variant="ghost"
      size="sm"
      class="site-header__menu"
      aria-haspopup="dialog"
      onclick={() => {
        open = true;
      }}
    >
      Menu
    </BlessButton>
  </div>
  <BlessSheet bind:open title="Menu">
    <nav aria-label="Main">
      <ul role="list" class="site-header__list">
        {#each links as l (l.label)}
          <li>
            {#if l.items}
              <span class="site-header__group">{l.label}</span>
              <ul role="list" class="site-header__list site-header__sub">
                {#each l.items as i (i.label)}
                  <li>
                    <a
                      href={i.href}
                      onclick={() => {
                        open = false;
                      }}
                    >
                      {i.label}
                    </a>
                  </li>
                {/each}
              </ul>
            {:else}
              <a
                href={l.href}
                aria-current={l.active ? "page" : undefined}
                onclick={() => {
                  open = false;
                }}
              >
                {l.label}
              </a>
            {/if}
          </li>
        {/each}
      </ul>
    </nav>
    <BlessButton
      href="#signin"
      variant="outline"
      block
      onclick={() => {
        open = false;
      }}
    >
      Sign in
    </BlessButton>
  </BlessSheet>
</header>

<style>
  .site-header {
    display: flex;
    align-items: center;
    gap: var(--bless-space-6);
    padding: var(--bless-space-3) var(--bless-space-6);
    border-bottom: 1px solid var(--bless-color-border);
    background: var(--bless-color-bg);
  }
  .site-header__brand {
    font-size: var(--bless-text-lg);
    font-weight: var(--bless-font-weight-bold);
    color: var(--bless-color-text);
    text-decoration: none;
  }
  .site-header__actions {
    display: flex;
    align-items: center;
    gap: var(--bless-space-2);
    margin-inline-start: auto;
  }
  :global(.site-header__menu) {
    display: none;
  }
  .site-header__list {
    margin: 0 0 var(--bless-space-6);
    padding: 0;
    list-style: none;
  }
  .site-header__list a,
  .site-header__group {
    display: block;
    padding: var(--bless-space-2) 0;
    color: var(--bless-color-text);
    text-decoration: none;
  }
  .site-header__list a[aria-current="page"] {
    font-weight: var(--bless-font-weight-bold);
  }
  .site-header__group {
    color: var(--bless-color-text-muted);
  }
  .site-header__list .site-header__sub {
    margin: 0;
    padding-inline-start: var(--bless-space-4);
  }
  @media (max-width: 720px) {
    .site-header {
      padding-inline: var(--bless-space-4);
    }
    :global(.site-header__nav),
    :global(.site-header__wide) {
      display: none;
    }
    :global(.site-header__menu) {
      display: inline-flex;
    }
  }
</style>
