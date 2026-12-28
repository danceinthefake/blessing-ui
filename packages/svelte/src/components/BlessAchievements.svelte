<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAchievement {
    id: string;
    title: string;
    description?: string;
    /** an emoji or a short text for the badge */
    icon: string;
    /** when it was earned, as text; with it, the badge is earned */
    earned?: string;
    /** for a badge not yet earned: how far along, as [now, goal] */
    progress?: [number, number];
  }

  export interface BlessAchievementsLabels {
    title: string;
    earned: (when: string) => string;
    locked: string;
    count: (earned: number, total: number) => string;
  }

  export interface BlessAchievementsProps extends BlessExpressionOptions {
    achievements: BlessAchievement[];
    labels?: Partial<BlessAchievementsLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessAchievements.css";

  let {
    expression,
    expressionMotion,
    achievements,
    labels,
    class: className = "",
    ...rest
  }: BlessAchievementsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAchievements");
  const text = $derived<BlessAchievementsLabels>({
    title: "Achievements",
    earned: (w: string) => `Earned ${w}`,
    locked: "Not earned yet",
    count: (e: number, t: number) => `${e} of ${t} earned`,
    ...(pack() as Partial<BlessAchievementsLabels>),
    ...labels,
  });

  const earnedCount = $derived(achievements.filter((a) => a.earned).length);
</script>

<section
  class={["bless-achieve", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-achieve__count">{text.count(earnedCount, achievements.length)}</p>
  <ul class="bless-stagger bless-achieve__grid">
    {#each achievements as a (a.id)}
      <li class="bless-achieve__item">
        <div class={["bless-achieve__card", a.earned ? "is-earned" : ""].filter(Boolean).join(" ")}>
          <span class="bless-achieve__icon" aria-hidden="true">{a.icon}</span>
          <strong class="bless-achieve__title">{a.title}</strong>
          {#if a.description}
            <span class="bless-achieve__desc">{a.description}</span>
          {/if}
          <span class="bless-achieve__state">
            {a.earned ? text.earned(a.earned) : text.locked}
          </span>
          {#if !a.earned && a.progress}
            <progress
              class="bless-achieve__bar"
              value={a.progress[0]}
              max={a.progress[1]}
              aria-label={`${a.title}: ${a.progress[0]} / ${a.progress[1]}`}
            ></progress>
            <span class="bless-achieve__num" aria-hidden="true">
              {a.progress[0]} / {a.progress[1]}
            </span>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
</section>
