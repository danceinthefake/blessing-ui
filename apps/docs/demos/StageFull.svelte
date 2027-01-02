<script lang="ts">
  import {
    BlessBadge,
    BlessDash,
    BlessSection,
    BlessSidebarNav,
    BlessStage,
    BlessText,
  } from "blessing-ui";
  import { navItems } from "./_nav";
  const withBase = (path: string) => path;
  let active = $state("#news");
  let open = $state(false);
</script>

<BlessStage bind:open>
  <BlessSection title="News">
    {#each Array.from({ length: 3 }, (_, n) => n + 1) as n (n)}
      <BlessText as="p">
        2019.04.0{n}<BlessDash />{#if n === 1}
          <BlessBadge />
        {/if}
        Blu-ray Disc BOX 発売決定 —
        {active}
      </BlessText>
    {/each}
  </BlessSection><BlessSection title="ストーリー" watermark="Story">
    {#each Array.from({ length: 6 }, (_, n) => n + 1) as n (n)}
      <BlessText as="p">第{n}話 — resize under 800px for the drawer</BlessText>
    {/each}
  </BlessSection>{#snippet background()}
    <div
      style="height: 100%; background: repeating-linear-gradient(45deg, var(--bless-color-surface) 0 12px, var(--bless-color-bg) 12px 24px);"
    ></div>{/snippet}
  {#snippet sidebar()}
    <BlessText
      as="p"
      size="xl"
      weight="thin"
      leading="none"
      style="margin-bottom: var(--bless-space-8)"
    >
      Blessing
    </BlessText><BlessSidebarNav
      items={navItems}
      {active}
      onselect={(i, e) => {
        if (!i.external) {
          e.preventDefault();
          active = i.href;
          open = false;
        }
      }}
    /><BlessText as="p" size="xs" muted style="margin-top: var(--bless-space-8)">
      <a href={withBase("/components/stage")} style="display: inline-block; padding-block: 15px">
        ← back to docs
      </a>
    </BlessText>{/snippet}
  {#snippet footer()}
    <BlessText size="2xs" muted>© Blessing UI</BlessText>{/snippet}
</BlessStage>
