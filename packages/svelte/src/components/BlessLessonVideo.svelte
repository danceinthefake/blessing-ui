<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessVideoNote {
    id: string;
    at: number;
    text: string;
  }

  export interface BlessLessonVideoLabels {
    notes: string;
    write: string;
    add: (time: string) => string;
    go: (time: string) => string;
    remove: (time: string) => string;
    empty: string;
  }

  export interface BlessLessonVideoProps extends BlessExpressionOptions {
    src: string;
    title: string;
    poster?: string;
    captions?: string;
    captionsLang?: string;
    notes?: BlessVideoNote[];
    labels?: Partial<BlessLessonVideoLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessLessonVideo.css";

  let {
    expression,
    expressionMotion,
    src,
    title,
    poster,
    captions,
    captionsLang,
    notes = $bindable<BlessVideoNote[] | undefined>(),
    labels,
    class: className = "",
    ...rest
  }: BlessLessonVideoProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLessonVideo");
  const text = $derived<BlessLessonVideoLabels>({
    notes: "Notes",
    write: "Write a note",
    add: (t: string) => `Add a note at ${t}`,
    go: (t: string) => `Go to ${t}`,
    remove: (t: string) => `Delete the note at ${t}`,
    empty: "No notes yet. Pause at a point and write what you want to keep.",
    ...(pack() as Partial<BlessLessonVideoLabels>),
    ...labels,
  });

  let video = $state<HTMLVideoElement | undefined>();
  let now = $state(0);
  let draft = $state("");

  function clock(s: number) {
    s = Math.floor(s);
    const p = (n: number) => String(n).padStart(2, "0");
    return s >= 3600
      ? `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`
      : `${Math.floor(s / 60)}:${p(s % 60)}`;
  }

  const list = $derived(notes ?? []);
  const sorted = $derived([...list].sort((a, b) => a.at - b.at));

  function add() {
    const t = draft.trim();
    if (!t) return;
    const at = Math.floor(now);
    notes = [...list, { id: `${at}-${list.length}`, at, text: t }];
    draft = "";
  }

  function go(at: number) {
    if (!video) return;
    video.currentTime = at;
    video.focus();
  }

  function remove(id: string) {
    notes = list.filter((n) => n.id !== id);
  }
</script>

<div class={["bless-lesson", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <!-- svelte-ignore a11y_media_has_caption -->
  <video
    bind:this={video}
    class="bless-lesson__video"
    {src}
    {poster}
    {title}
    controls
    preload="metadata"
    ontimeupdate={(e) => (now = (e.currentTarget as HTMLVideoElement).currentTime)}
  >
    {#if captions}
      <track kind="captions" src={captions} srclang={captionsLang} default />
    {/if}
  </video>
  <section class="bless-lesson__notes" aria-label={text.notes}>
    <form
      class="bless-lesson__form"
      onsubmit={(e) => {
        e.preventDefault();
        add();
      }}
    >
      <textarea bind:value={draft} rows={2} aria-label={text.write} placeholder={text.write}
      ></textarea>
      <button type="submit">{text.add(clock(now))}</button>
    </form>
    {#if !list.length}
      <p class="bless-lesson__empty">{text.empty}</p>
    {:else}
      <ol class="bless-lesson__list" role="list">
        {#each sorted as n (n.id)}
          <li>
            <div class="bless-lesson__note">
              <button
                type="button"
                class="bless-lesson__time"
                aria-label={text.go(clock(n.at))}
                onclick={() => go(n.at)}
              >
                {clock(n.at)}
              </button>
              <span class="bless-lesson__text">{n.text}</span>
              <button
                type="button"
                class="bless-lesson__remove"
                aria-label={text.remove(clock(n.at))}
                onclick={() => remove(n.id)}
              >
                ✕
              </button>
            </div>
          </li>
        {/each}
      </ol>
    {/if}
  </section>
</div>
