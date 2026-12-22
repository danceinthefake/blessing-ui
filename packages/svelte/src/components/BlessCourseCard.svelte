<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCourseCardLabels {
    by: (name: string) => string;
    lessons: (n: number) => string;
    level: string;
    done: (pct: number) => string;
    finished: string;
  }

  export interface BlessCourseCardProps extends BlessExpressionOptions {
    title: string;
    href?: string;
    image?: string;
    /** describe the image; leave empty when the title says enough */
    imageAlt?: string;
    teacher?: string;
    lessons?: number;
    /** the length as text, for example "6 h 30 min" */
    duration?: string;
    level?: string;
    /** the share of the course that the learner did, 0 to 100; leave it out before they start */
    progress?: number;
    labels?: Partial<BlessCourseCardLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessCourseCard.css";

  let {
    expression,
    expressionMotion,
    title,
    href,
    image,
    imageAlt = "",
    teacher,
    lessons,
    duration,
    level,
    progress,
    labels,
    class: className = "",
    ...rest
  }: BlessCourseCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCourseCard");
  const text = $derived<BlessCourseCardLabels>({
    by: (n: string) => `by ${n}`,
    lessons: (n: number) => (n === 1 ? "1 lesson" : `${n} lessons`),
    level: "Level",
    done: (p: number) => `${p}% done`,
    finished: "Finished",
    ...(pack() as Partial<BlessCourseCardLabels>),
    ...labels,
  });

  const pct = $derived(
    progress == null ? undefined : Math.round(Math.min(100, Math.max(0, progress))),
  );
</script>

<article
  class={["bless-course", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if image}
    <img src={image} alt={imageAlt} class="bless-course__image" />
  {/if}
  <div class="bless-course__body">
    <h3 class="bless-course__title">
      {#if href}
        <a {href}>{title}</a>
      {:else}
        {title}
      {/if}
    </h3>
    {#if teacher}
      <div class="bless-course__teacher">{text.by(teacher)}</div>
    {/if}
    <ul class="bless-course__facts" role="list">
      {#if lessons != null}
        <li>{text.lessons(lessons)}</li>
      {/if}
      {#if duration}
        <li>{duration}</li>
      {/if}
      {#if level}
        <li>{text.level}: {level}</li>
      {/if}
    </ul>
    {#if pct != null}
      <div class="bless-course__progress">
        <div class="bless-course__bar" aria-hidden="true">
          <span style={`inline-size:${pct}%`}></span>
        </div>
        <span>{pct === 100 ? `✓ ${text.finished}` : text.done(pct)}</span>
      </div>
    {/if}
  </div>
</article>
