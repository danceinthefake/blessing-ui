<script lang="ts">
  import {
    BlessBottomTabs,
    BlessButton,
    BlessLayout,
    BlessSidebarNav,
    BlessText,
  } from "blessing-ui";
  import { navItems } from "./_nav";
  const withBase = (path: string) => path;
  let left = $state(false);
  let right = $state(false);
  let tab = $state("home");
</script>

<BlessLayout bind:left bind:right breakpoint={900}>
  <div style="padding: 16px; max-width: 720px">
    <BlessText as="h1" size="lg" weight="light">Layout</BlessText>
    <BlessText as="p" size="sm" muted>
      Resize below 900px: drawers go off-canvas, swipe in from the edges on touch, header hides on
      scroll down. Above: drawers sit beside the page.
    </BlessText>
    {#each Array.from({ length: 80 }, (_, n) => n + 1) as n (n)}
      <BlessText as="p">第{n}話 — scroll to see the header reveal</BlessText>
    {/each}
  </div>
  {#snippet header()}
    <div style="display: flex; align-items: center; gap: 12px; padding: 10px 16px">
      <BlessButton
        size="sm"
        variant="ghost"
        aria-label="Menu"
        onclick={() => {
          left = !left;
        }}
      >
        ☰
      </BlessButton>
      <BlessText weight="bold" style="flex: 1">Blessing</BlessText>
      <BlessButton
        size="sm"
        variant="ghost"
        aria-label="Filters"
        onclick={() => {
          right = !right;
        }}
      >
        ⚙
      </BlessButton>
    </div>{/snippet}
  {#snippet leftSlot()}
    <div style="padding: 16px">
      <BlessSidebarNav
        items={navItems}
        active="#news"
        onselect={(i, e) => {
          if (!i.external) {
            e.preventDefault();
            left = false;
          }
        }}
      />
      <BlessText as="p" size="xs" muted style="margin-top: 24px">
        <a href={withBase("/components/layout")} style="display: inline-block; padding-block: 15px">
          ← back to docs
        </a>
      </BlessText>
    </div>{/snippet}
  {#snippet rightSlot()}
    <div style="padding: 16px">
      <BlessText weight="bold">Filters</BlessText>
      <BlessText as="p" size="sm" muted>right drawer</BlessText>
    </div>{/snippet}
  {#snippet footer()}
    <BlessBottomTabs
      bind:value={tab}
      inline
      items={[
        { label: "Home", value: "home", icon: "⌂" },
        { label: "Search", value: "search", icon: "⌕" },
        { label: "Me", value: "me", icon: "◯" },
      ]}
    />{/snippet}
</BlessLayout>
