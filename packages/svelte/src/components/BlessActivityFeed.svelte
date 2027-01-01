<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessActivity {
    id: string | number;
    /** the person who did it */
    actor: { name: string; avatar?: string };
    /** what they did, for example "merged" or "commented on" */
    action: string;
    /** the thing they did it to, for example "#42" */
    target?: string;
    /** a link for the target */
    href?: string;
    /** a Date, a timestamp in ms, or a date string */
    time: Date | number | string;
  }

  export interface BlessActivityFeedProps extends BlessExpressionOptions {
    events: BlessActivity[];
    /** language of the day names and the times, for example `id`. Default: English. */
    locale?: string;
    /** a fixed "now" for the day groups and the times */
    now?: Date | number;
    class?: string;
    event?: Snippet<[{ event: BlessActivity }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { toDate } from "@blessing-ui/core/helpers/relativeTime";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessRelativeTime from "./BlessRelativeTime.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessActivityFeed.css";

  let {
    expression,
    expressionMotion,
    events,
    locale = "en",
    now,
    class: className = "",
    event: eventSnippet,
    ...rest
  }: BlessActivityFeedProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let mounted = $state(false);
  $effect(() => {
    mounted = true;
  });

  const fixed = $derived(now !== undefined);

  function dayKey(d: Date, local: boolean) {
    return local
      ? Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
      : Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  }

  const groups = $derived.by(() => {
    const local = mounted || fixed;
    const nowDate = new Date(now ?? Date.now());
    const today = dayKey(nowDate, local);
    const rel = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    const date = new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeZone: local ? undefined : "UTC",
    });
    const out: { key: number; title: string; events: BlessActivity[] }[] = [];
    const sorted = [...events].sort((a, b) => +toDate(b.time) - +toDate(a.time));
    for (const e of sorted) {
      const d = toDate(e.time);
      const key = dayKey(d, local);
      let g = out.at(-1);
      if (g?.key !== key) {
        const ago = Math.round((key - today) / 86_400_000);
        const title = local && ago >= -1 && ago <= 0 ? rel.format(ago, "day") : date.format(d);
        out.push((g = { key, title: title[0]!.toUpperCase() + title.slice(1), events: [] }));
      }
      g.events.push(e);
    }
    return out;
  });
</script>

<div
  class={["bless-activity", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each groups as g (g.key)}
    <section class="bless-activity__day" aria-label={g.title}>
      <p class="bless-activity__date" aria-hidden="true">{g.title}</p>
      <ol class="bless-stagger bless-activity__list">
        {#each g.events as e (e.id)}
          <li class="bless-activity__item">
            <BlessAvatar src={e.actor.avatar} name={e.actor.name} alt="" size="sm" />
            <p class="bless-activity__text">
              {#if eventSnippet}
                {@render eventSnippet({ event: e })}
              {:else}
                <strong>{e.actor.name}</strong>
                {e.action}
                {#if e.target}
                  {#if e.href}
                    <a href={e.href} class="bless-inline-link bless-activity__target">{e.target}</a>
                  {:else}
                    <span class="bless-activity__target">{e.target}</span>
                  {/if}
                {/if}
              {/if}
            </p>
            <BlessRelativeTime
              class="bless-activity__time"
              value={e.time}
              {locale}
              {now}
              format="short"
            />
          </li>
        {/each}
      </ol>
    </section>
  {/each}
</div>
