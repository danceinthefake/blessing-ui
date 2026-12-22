<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessResumeItem {
    id: string;
    title: string;
    /** for example "S1 · E4: Pick a microphone" */
    subtitle?: string;
    image: string;
    href: string;
    /** how much is done, 0 to 1 */
    progress: number;
    /** the length in minutes, for the time left */
    minutes?: number;
  }

  export interface BlessContinueWatchingLabels {
    title: string;
    left: (minutes: number) => string;
    done: (percent: number) => string;
    remove: (title: string) => string;
  }

  export interface BlessContinueWatchingProps extends BlessExpressionOptions {
    items: BlessResumeItem[];
    labels?: Partial<BlessContinueWatchingLabels>;
    class?: string;
    onremove?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessContinueWatching.css";

  let {
    expression,
    expressionMotion,
    items,
    labels,
    class: className = "",
    onremove,
    ...rest
  }: BlessContinueWatchingProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessContinueWatching");
  const text = $derived<BlessContinueWatchingLabels>({
    title: "Continue watching",
    left: (m: number) => `${m} min left`,
    done: (p: number) => `${p}% done`,
    remove: (t: string) => `Remove ${t} from this row`,
    ...(pack() as Partial<BlessContinueWatchingLabels>),
    ...labels,
  });

  const uid = $props.id();

  function where(i: BlessResumeItem) {
    return i.minutes
      ? text.left(Math.max(1, Math.round(i.minutes * (1 - i.progress))))
      : text.done(Math.round(i.progress * 100));
  }
</script>

{#if items.length}
  <section
    class={["bless-resume", className].filter(Boolean).join(" ")}
    aria-labelledby="{uid}-title"
    {...rest}
    {...expressionFrame()}
  >
    <h3 id="{uid}-title" class="bless-resume__title">{text.title}</h3>
    <ul class="bless-stagger bless-resume__list">
      {#each items as i (i.id)}
        <li class="bless-resume__item">
          <a class="bless-resume__link" href={i.href}>
            <span class="bless-resume__image">
              <img src={i.image} alt="" loading="lazy" />
              <span class="bless-resume__bar" aria-hidden="true">
                <span style="inline-size:{Math.min(1, Math.max(0, i.progress)) * 100}%"></span>
              </span>
            </span>
            <span class="bless-resume__name">{i.title}</span>{" "}{#if i.subtitle}<span
                class="bless-resume__sub"
              >
                {i.subtitle}
              </span>{" "}{/if}<span class="bless-resume__left">{where(i)}</span>
          </a>
          <button
            type="button"
            class="bless-resume__x"
            aria-label={text.remove(i.title)}
            title={text.remove(i.title)}
            onclick={() => onremove?.(i.id)}
          >
            ✕
          </button>
        </li>
      {/each}
    </ul>
  </section>
{/if}
