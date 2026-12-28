<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAspectRatio,
    BlessBadge,
    BlessButton,
    BlessCard,
    BlessDataView,
    BlessSection,
    BlessText,
  } from "blessing-ui";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  type Release = {
    id: string;
    kind: "Blu-ray" | "CD";
    title: string;
    date: string;
    price: string;
    color: string;
    soon?: boolean;
  };
  const all: Release[] = [
    {
      id: "bd-box",
      kind: "Blu-ray",
      title: "Blu-ray Disc BOX",
      date: "2026.12.24",
      price: "¥38,500",
      color: "#3d3e3f",
      soon: true,
    },
    {
      id: "op",
      kind: "CD",
      title: "オープニングテーマ「Sky Clad」",
      date: "2026.10.29",
      price: "¥1,980",
      color: "#e85078",
    },
    {
      id: "ed",
      kind: "CD",
      title: "エンディングテーマ「Fine」",
      date: "2026.11.12",
      price: "¥1,980",
      color: "#b878b0",
    },
    {
      id: "ost",
      kind: "CD",
      title: "オリジナル・サウンドトラック",
      date: "2027.01.20",
      price: "¥3,300",
      color: "#4090d0",
      soon: true,
    },
  ];
  // soonest first, whatever order they were entered in
  const releases = [...all].sort((a, b) => a.date.localeCompare(b.date));
</script>

<BlessSection title="Release" watermark="BD & CD" class="release">
  <BlessDataView
    items={releases}
    layout="grid"
    columns="150px"
    switchable={false}
    rowKey={(r) => r.id}
    label="Releases"
  >
    {#snippet item({ item: r })}
      <BlessCard label={r.kind}>
        <BlessText as="p" weight="bold" size="sm">{r.title}</BlessText>
        <BlessText as="p" size="xs" muted>{r.date} 発売</BlessText>
        <div class="release__row">
          <BlessText weight="bold">{r.price}</BlessText>
          {#if r.soon}
            <BlessBadge color="warning">予約受付中</BlessBadge>
          {/if}
        </div>
        {#snippet media()}
          <BlessAspectRatio ratio={r.kind === "CD" ? 1 : 3 / 4}>
            <div class="release__cover" style:--_c={r.color} aria-hidden="true">
              {r.kind === "CD" ? "♪" : "BD"}
            </div>
          </BlessAspectRatio>{/snippet}
        {#snippet footer()}
          <BlessButton
            size="sm"
            variant={r.soon ? "solid" : "outline"}
            aria-label={`${r.title} を${r.soon ? "予約" : "購入"}`}
            href="#"
          >
            {r.soon ? "予約" : "購入"}
          </BlessButton>{/snippet}
      </BlessCard>{/snippet}
  </BlessDataView>
</BlessSection>

<style>
  :global(.release) {
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  /* card labels hang above the card edge — leave room under the heading */
  :global(.release) :global(.bless-dataview__items) {
    padding-top: var(--bless-space-3);
  }
  .release__cover {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    background: linear-gradient(160deg, var(--_c), color-mix(in srgb, var(--_c) 55%, #000));
    color: #fff;
    font-size: var(--bless-text-xl);
    font-weight: var(--bless-font-weight-thin);
  }
  .release__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--bless-space-2);
    margin-top: var(--bless-space-2);
  }
</style>
