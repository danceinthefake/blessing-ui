<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLesson {
    id: string;
    title: string;
    meta?: string;
    done?: boolean;
  }

  export interface BlessLessonPathLabels {
    title: string;
    done: string;
    current: string;
    locked: string;
    progress: (done: number, total: number) => string;
  }

  export interface BlessLessonPathProps extends BlessExpressionOptions {
    lessons: BlessLesson[];
    labels?: Partial<BlessLessonPathLabels>;
    class?: string;
    onselect?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessLessonPath.css";

  let {
    expression,
    expressionMotion,
    lessons,
    labels,
    class: className = "",
    onselect,
    ...rest
  }: BlessLessonPathProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLessonPath");
  const text = $derived<BlessLessonPathLabels>({
    title: "Lessons",
    done: "done",
    current: "start here",
    locked: "locked",
    progress: (d: number, t: number) => `${d} of ${t} lessons done`,
    ...(pack() as Partial<BlessLessonPathLabels>),
    ...labels,
  });

  const current = $derived(lessons.findIndex((l) => !l.done));
  const doneCount = $derived(lessons.filter((l) => l.done).length);

  const MARK = { done: "✓", current: "▶", locked: "" } as const;

  function state(i: number) {
    const l = lessons[i];
    if (!l) return "locked" as const;
    return l.done ? ("done" as const) : i === current ? ("current" as const) : ("locked" as const);
  }
</script>

<nav
  class={["bless-path", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-path__progress">{text.progress(doneCount, lessons.length)}</p>
  <ol class="bless-stagger bless-path__list">
    {#each lessons as l, i (l.id)}
      {@const st = state(i)}
      <li
        class={[
          "bless-path__item",
          `is-${st}`,
          i % 4 === 1 ? "is-right" : "",
          i % 4 === 3 ? "is-left" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          type="button"
          class="bless-path__node"
          disabled={st === "locked"}
          aria-current={st === "current" ? "step" : undefined}
          onclick={() => onselect?.(l.id)}
        >
          <span class="bless-path__mark" aria-hidden="true">
            {#if st === "locked"}
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                <path d="M5 7V5a3 3 0 0 1 6 0v2h1v7H4V7h1Zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2Z" />
              </svg>
            {:else}
              {MARK[st]}
            {/if}
          </span>
          <span class="bless-path__text">
            <strong>{l.title}</strong>
            <span class="bless-path__meta">
              {#if l.meta}{l.meta}{" · "}{/if}{text[st]}
            </span>
          </span>
        </button>
      </li>
    {/each}
  </ol>
</nav>
