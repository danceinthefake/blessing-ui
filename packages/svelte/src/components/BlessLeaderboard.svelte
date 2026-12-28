<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLeader {
    id: string | number;
    name: string;
    score: number;
    avatar?: string;
    previous?: number;
  }

  export interface BlessLeaderboardLabels {
    rank: string;
    name: string;
    score: string;
    change: string;
    up: (places: number) => string;
    down: (places: number) => string;
    same: string;
    new: string;
    you: string;
  }

  export interface BlessLeaderboardProps extends BlessExpressionOptions {
    rows: BlessLeader[];
    me?: string | number;
    limit?: number;
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<BlessLeaderboardLabels>;
    class?: string;
    [key: string]: unknown;
  }

  export function rankLeaders<T extends { score: number }>(rows: T[]): (T & { rank: number })[] {
    const sorted = [...rows].sort((a, b) => b.score - a.score);
    let rank = 0;
    return sorted.map((r, i) => {
      if (!i || sorted[i - 1]!.score !== r.score) rank = i + 1;
      return { ...r, rank };
    });
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessLeaderboard.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    rows,
    me,
    limit = 0,
    format,
    label = "Leaderboard",
    labels,
    class: className = "",
    ...rest
  }: BlessLeaderboardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLeaderboard");
  const text = $derived<BlessLeaderboardLabels>({
    rank: "Place",
    name: "Name",
    score: "Score",
    change: "Change",
    up: (n: number) => `up ${n}`,
    down: (n: number) => `down ${n}`,
    same: "no change",
    new: "new",
    you: "you",
    ...(pack() as Partial<BlessLeaderboardLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);
  const ranked = $derived(rankLeaders(rows));
  const shown = $derived.by(() => {
    const all = ranked;
    if (!limit || all.length <= limit)
      return { top: all, mine: undefined as (typeof all)[number] | undefined };
    const top = all.slice(0, limit);
    const mine = top.some((r) => r.id === me) ? undefined : all.find((r) => r.id === me);
    return { top, mine };
  });

  function move(r: BlessLeader & { rank: number }) {
    return r.previous === undefined
      ? { dir: "new" as const, text: text.new }
      : r.previous > r.rank
        ? { dir: "up" as const, text: text.up(r.previous - r.rank) }
        : r.previous < r.rank
          ? { dir: "down" as const, text: text.down(r.rank - r.previous) }
          : { dir: "same" as const, text: text.same };
  }
</script>

<table
  class={["bless-leaders", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <caption class="bless-sr">{label}</caption>
  <thead class="bless-sr">
    <tr>
      <th scope="col">{text.rank}</th>
      <th scope="col">{text.name}</th>
      <th scope="col">{text.change}</th>
      <th scope="col">{text.score}</th>
    </tr>
  </thead>
  <tbody class="bless-stagger">
    {#each [shown.top, shown.mine ? [shown.mine] : []] as group, g (g)}
      {#if g === 1 && group.length}
        <tr class="bless-leaders__gap" aria-hidden="true"><td colspan="4">⋯</td></tr>
      {/if}
      {#each group as r (r.id)}
        {@const m = move(r)}
        <tr
          class={[
            "bless-leaders__row",
            r.id === me ? "is-me" : "",
            r.rank <= 3 ? `is-top${r.rank}` : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-current={r.id === me ? "true" : undefined}
        >
          <td class="bless-leaders__rank">{r.rank}</td>
          <th scope="row" class="bless-leaders__name">
            <span class="bless-leaders__who">
              <BlessAvatar src={r.avatar} name={r.name} alt="" size="sm" />
              <span>{r.name}</span>
              {#if r.id === me}<span class="bless-leaders__you">{text.you}</span>{/if}
            </span>
          </th>
          <td class={["bless-leaders__move", `is-${m.dir}`].join(" ")}>
            <span aria-hidden="true">
              {m.dir === "up"
                ? `▲ ${r.previous! - r.rank}`
                : m.dir === "down"
                  ? `▼ ${r.rank - r.previous!}`
                  : m.dir === "new"
                    ? "●"
                    : "–"}
            </span>
            <span class="bless-sr">{m.text}</span>
          </td>
          <td class="bless-leaders__score">{fmt(r.score)}</td>
        </tr>
      {/each}
    {/each}
  </tbody>
</table>
