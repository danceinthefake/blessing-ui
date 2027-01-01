<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessForumTopic {
    id: string;
    title: string;
    href?: string;
    author: string;
    replies: number;
    views?: number;
    last?: { author: string; time: string };
    pinned?: boolean;
    locked?: boolean;
    solved?: boolean;
    tags?: string[];
  }

  export interface BlessForumTopicsLabels {
    title: string;
    pinned: string;
    locked: string;
    solved: string;
    by: (name: string) => string;
    replies: (count: string) => string;
    views: (count: string) => string;
    last: (name: string, time: string) => string;
  }

  export interface BlessForumTopicsProps extends BlessExpressionOptions {
    topics: BlessForumTopic[];
    locale?: string;
    labels?: Partial<BlessForumTopicsLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessForumTopics.css";

  let {
    expression,
    expressionMotion,
    topics,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessForumTopicsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessForumTopics");
  const text = $derived<BlessForumTopicsLabels>({
    title: "Topics",
    pinned: "Pinned",
    locked: "Locked",
    solved: "Solved",
    by: (n: string) => `by ${n}`,
    replies: (n: string) => `${n} replies`,
    views: (n: string) => `${n} views`,
    last: (n: string, t: string) => `Last post by ${n}, ${t}`,
    ...(pack() as Partial<BlessForumTopicsLabels>),
    ...labels,
  });

  const short = $derived(
    new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
  );

  function flags(t: BlessForumTopic) {
    return [
      t.pinned && { key: "pinned", mark: "📌︎", word: text.pinned },
      t.solved && { key: "solved", mark: "✓", word: text.solved },
      t.locked && { key: "locked", mark: "⊘", word: text.locked },
    ].filter((f): f is { key: string; mark: string; word: string } => Boolean(f));
  }

  const ordered = $derived([...topics.filter((t) => t.pinned), ...topics.filter((t) => !t.pinned)]);
</script>

<section
  class={["bless-forum", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-stagger bless-forum__list">
    {#each ordered as t (t.id)}
      <li
        class={["bless-forum__topic", t.href && "bless-destination", t.pinned ? "is-pinned" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <BlessAvatar name={t.author} alt="" size="sm" />
        <div class="bless-forum__main">
          {#if flags(t).length}
            <span class="bless-forum__flags">
              {#each flags(t) as f (f.key)}
                <span class={["bless-forum__flag", `is-${f.key}`].join(" ")}>
                  <span aria-hidden="true">{f.mark}</span>
                  {f.word}
                </span>
                {" "}
              {/each}
            </span>
          {/if}
          {#if t.href}
            <a class="bless-forum__title" href={t.href}>{t.title}</a>
          {:else}
            <strong class="bless-forum__title">{t.title}</strong>
          {/if}
          <span class="bless-forum__meta">
            {text.by(t.author)}{#each t.tags ?? [] as tag (tag)}{" · "}#{tag}{/each}
          </span>
        </div>
        <div class="bless-forum__stats">
          <span>{text.replies(short.format(t.replies))}</span>
          {#if t.views !== undefined}
            <span>{text.views(short.format(t.views))}</span>
          {/if}
          {#if t.last}
            <span class="bless-forum__last">{text.last(t.last.author, t.last.time)}</span>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
</section>
