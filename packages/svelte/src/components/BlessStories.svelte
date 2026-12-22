<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessStory {
    id: string;
    image: string;
    alt: string;
    caption?: string;
    time?: string;
  }

  export interface BlessStoryPerson {
    id: string;
    name: string;
    avatar?: string;
    seen?: boolean;
    stories: BlessStory[];
  }

  export interface BlessStoriesLabels {
    title: string;
    open: (name: string) => string;
    new: string;
    previous: string;
    next: string;
    pause: string;
    play: string;
    progress: (n: number, total: number) => string;
  }

  export interface BlessStoriesProps extends BlessExpressionOptions {
    people: BlessStoryPerson[];
    duration?: number;
    labels?: Partial<BlessStoriesLabels>;
    class?: string;
    onseen?: (personId: string, storyId: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessModal from "./BlessModal.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessStories.css";

  let {
    expression,
    expressionMotion,
    people,
    duration = 5,
    labels,
    class: className = "",
    onseen,
    ...rest
  }: BlessStoriesProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessStories");
  const text = $derived<BlessStoriesLabels>({
    title: "Stories",
    open: (n: string) => `Stories of ${n}`,
    new: "new",
    previous: "Previous story",
    next: "Next story",
    pause: "Pause",
    play: "Play",
    progress: (n: number, t: number) => `Story ${n} of ${t}`,
    ...(pack() as Partial<BlessStoriesLabels>),
    ...labels,
  });

  let open = $state(false);
  let who = $state(0);
  let at = $state(0);
  let elapsed = $state(0);
  let paused = $state(false);

  const person = $derived(people[who]);
  const story = $derived(person?.stories[at]);

  let timer: ReturnType<typeof setInterval> | undefined;
  const stopTimer = () => {
    if (timer) clearInterval(timer);
    timer = undefined;
  };

  function show(p: number) {
    who = p;
    at = 0;
    elapsed = 0;
    paused = false;
    open = true;
  }

  function step(d: 1 | -1) {
    elapsed = 0;
    const n = at + d;
    const stories = person?.stories.length ?? 0;
    if (n >= 0 && n < stories) at = n;
    else if (d === 1 && who + 1 < people.length) {
      who++;
      at = 0;
    } else if (d === -1 && who > 0) {
      who--;
      at = people[who]!.stories.length - 1;
    } else if (d === 1) open = false;
  }

  $effect(() => {
    const o = open;
    const p = paused;
    stopTimer();
    if (o && !p) {
      timer = setInterval(() => {
        elapsed += 0.1;
        if (elapsed >= duration) step(1);
      }, 100);
    }
    return stopTimer;
  });

  // Like the watches of 0.14: a story counts as seen when it changes while open, or when the viewer opens.
  let seenFirst = true;
  $effect(() => {
    const s = story;
    const o = open;
    if (seenFirst) {
      seenFirst = false;
      return;
    }
    if (s && o && person) onseen?.(person.id, s.id);
  });

  function onKey(e: KeyboardEvent) {
    const k = logicalKey(e);
    if (k === "ArrowRight") step(1);
    else if (k === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  }
</script>

<div
  class={["bless-stories", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-stagger bless-stories__rings" aria-label={text.title}>
    {#each people as p, i (p.id)}
      <li>
        <button
          type="button"
          class={["bless-stories__ring", p.seen ? "is-seen" : ""].filter(Boolean).join(" ")}
          onclick={() => show(i)}
        >
          <span class="bless-stories__avatar">
            <BlessAvatar name={p.name} src={p.avatar} alt="" size="lg" />
          </span>
          <span class="bless-stories__name">{p.name}</span>
          <span class="bless-sr">{text.open(p.name)}{p.seen ? "" : `, ${text.new}`}</span>
        </button>
      </li>
    {/each}
  </ul>
  <BlessModal bind:open size="sm" title={person?.name} class="bless-stories__modal">
    {#if story && person}
      <!-- svelte-ignore a11y_no_static_element_interactions (it handles the arrow keys of the focused button inside it) -->
      <div class="bless-stories__viewer" onkeydown={onKey}>
        <div class="bless-stories__bars" aria-hidden="true">
          {#each person.stories as s, i (s.id)}
            <span class="bless-stories__bar">
              <span
                class="bless-stories__fill"
                style:inline-size={i < at
                  ? "100%"
                  : i > at
                    ? "0%"
                    : `${Math.min(100, (elapsed / duration) * 100)}%`}
              ></span>
            </span>
          {/each}
        </div>
        <p class="bless-sr" aria-live="polite">{text.progress(at + 1, person.stories.length)}</p>
        <img class="bless-stories__image" src={story.image} alt={story.alt} />
        {#if story.caption || story.time}
          <p class="bless-stories__caption">
            {story.caption}
            {#if story.time}
              <span class="bless-stories__time">{story.time}</span>
            {/if}
          </p>
        {/if}
        <div class="bless-stories__controls">
          <button type="button" aria-label={text.previous} onclick={() => step(-1)}>‹</button>
          <button
            type="button"
            aria-pressed={paused}
            aria-label={paused ? text.play : text.pause}
            onclick={() => (paused = !paused)}
          >
            {paused ? "▶" : "❚❚"}
          </button>
          <button type="button" aria-label={text.next} onclick={() => step(1)}>›</button>
        </div>
      </div>
    {/if}
  </BlessModal>
</div>
