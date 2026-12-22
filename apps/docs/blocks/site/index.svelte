<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import type { Snippet } from "svelte";
  import {
    BlessSidebarNav,
    BlessStage,
    BlessText,
    useScrollSpy,
    type BlessNavItem,
  } from "blessing-ui";
  // composition block: it assembles the sibling official-site blocks, so copy those folders too
  import News from "../news/index.svelte";
  import OnAir from "../onair/index.svelte";
  import Character from "../character/index.svelte";
  import Staff from "../staff/index.svelte";
  import Release from "../release/index.svelte";
  import Story from "../story/index.svelte";

  let {
    sidebarAfter,
    expression,
    expressionMotion,
  }: BlessExpressionOptions & { sidebarAfter?: Snippet } = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const sections = [
    { id: "news", label: "News", c: News, badge: true },
    { id: "onair", label: "On Air", c: OnAir },
    { id: "character", label: "Character", c: Character },
    { id: "staff", label: "Staff & Cast", c: Staff },
    { id: "release", label: "Release", c: Release, badge: "BOX" },
    { id: "story", label: "Story", c: Story },
  ];
  const nav: BlessNavItem[] = [
    ...sections.map((s) => ({ label: s.label, href: `#${s.id}`, badge: s.badge })),
    { label: "Shop", href: "https://example.com", external: true },
  ];
  // the docs pass a link back to the blocks list after the navigation

  let open = $state(false);
  const scrollSpy = useScrollSpy(sections.map((s) => s.id));
</script>

<BlessStage bind:open>
  {#snippet background()}
    <!-- key visual goes here; a gradient stands in -->
    <div class="site__kv"></div>
  {/snippet}
  {#snippet sidebar()}
    <!-- the site's name is the page's one h1; each section below carries its own h2 -->
    <BlessText as="h1" size="xl" weight="thin" leading="none" class="site__brand">
      Blessing
    </BlessText>
    <BlessText as="p" size="2xs" muted tracking="wider" uppercase class="site__sub">
      TV Anime Official
    </BlessText>
    <BlessSidebarNav
      items={nav}
      active={`#${scrollSpy.active}`}
      onselect={(i) => !i.external && (open = false)}
    />
    {@render sidebarAfter?.()}
  {/snippet}

  {#each sections as s (s.id)}
    <section id={s.id} class="site__section">
      <s.c />
    </section>
  {/each}

  {#snippet footer()}
    <BlessText size="2xs" muted>© Blessing Software</BlessText>
  {/snippet}
</BlessStage>

<style>
  .site__kv {
    height: 100%;
    background:
      radial-gradient(
        60% 80% at 80% 20%,
        color-mix(in srgb, var(--bless-color-accent) 18%, transparent),
        transparent
      ),
      linear-gradient(180deg, var(--bless-color-surface), var(--bless-color-bg));
  }
  :global(.site__brand) {
    margin-bottom: var(--bless-space-1);
  }
  :global(.site__sub) {
    margin-bottom: var(--bless-space-8);
  }
  .site__section {
    scroll-margin-top: var(--bless-space-6);
  }
  .site__section + .site__section {
    border-top: var(--bless-border-width) solid var(--bless-color-border);
  }
</style>
