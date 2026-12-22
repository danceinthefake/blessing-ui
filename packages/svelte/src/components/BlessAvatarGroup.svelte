<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAvatarGroupItem {
    src?: string;
    name?: string;
    alt?: string;
  }

  export interface BlessAvatarGroupLabels {
    more: (n: number) => string;
  }

  export interface BlessAvatarGroupProps extends BlessExpressionOptions {
    items: BlessAvatarGroupItem[];
    /** how many avatars show; the rest become one "+N" plate */
    max?: number;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    color?: "surface" | "accent" | "text";
    labels?: Partial<BlessAvatarGroupLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessAvatarGroup.css";

  let {
    expression,
    expressionMotion,
    items,
    max = 5,
    size = "md",
    color = "surface",
    labels,
    class: className = "",
    ...rest
  }: BlessAvatarGroupProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAvatarGroup");
  const text = $derived<BlessAvatarGroupLabels>({
    more: (n: number) => `${n} more`,
    ...(pack() as Partial<BlessAvatarGroupLabels>),
    ...labels,
  });

  const shown = $derived(items.slice(0, Math.max(0, max)));
  const hidden = $derived(items.slice(shown.length));
  const moreTitle = $derived(
    hidden
      .map((h) => h.alt ?? h.name ?? "")
      .filter(Boolean)
      .join(", ") || undefined,
  );
</script>

<span
  class={["bless-avatar-group", className].filter(Boolean).join(" ")}
  role="group"
  {...rest}
  {...expressionFrame()}
>
  {#each shown as item, i (i)}
    <BlessAvatar src={item.src} name={item.name} alt={item.alt} {size} {color} />
  {/each}
  {#if hidden.length}
    <BlessAvatar
      class="bless-avatar-group__more"
      name={text.more(hidden.length)}
      title={moreTitle}
      {size}
      color="text"
    >
      +{hidden.length}
    </BlessAvatar>
  {/if}
</span>
