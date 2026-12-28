<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTeamMember {
    name: string;
    role: string;
    photo?: string;
    bio?: string;
    links?: { label: string; href: string }[];
  }

  export interface BlessTeamGridProps extends BlessExpressionOptions {
    people: BlessTeamMember[];
    labels?: Partial<{ of: (name: string) => string }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessTeamGrid.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    people,
    labels,
    class: className = "",
    ...rest
  }: BlessTeamGridProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTeamGrid");
  const text = $derived({
    of: (n: string) => ` of ${n}`,
    ...(pack() as Partial<{ of: (name: string) => string }>),
    ...labels,
  });
</script>

<ul
  class={["bless-stagger", "bless-team", className].filter(Boolean).join(" ")}
  role="list"
  {...rest}
  {...expressionFrame()}
>
  {#each people as p (p.name)}
    <li class="bless-team__person">
      {#if p.photo}
        <img src={p.photo} alt="" class="bless-team__photo" loading="lazy" />
      {:else}
        <BlessAvatar name={p.name} size="xl" class="bless-team__photo" />
      {/if}
      <h3 class="bless-team__name">{p.name}</h3>
      <div class="bless-team__role">{p.role}</div>
      {#if p.bio}
        <div class="bless-team__bio">{p.bio}</div>
      {/if}
      {#if p.links?.length}
        <ul class="bless-team__links" role="list">
          {#each p.links as l (l.href)}
            <li>
              <a href={l.href}>{l.label}<span class="bless-sr">{text.of(p.name)}</span></a>
            </li>
          {/each}
        </ul>
      {/if}
    </li>
  {/each}
</ul>
