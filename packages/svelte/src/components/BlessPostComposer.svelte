<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessNewPost {
    text: string;
    images: File[];
    poll?: string[];
  }

  export interface BlessPostComposerLabels {
    placeholder: string;
    left: (count: number) => string;
    over: (count: number) => string;
    image: string;
    poll: string;
    choice: (n: number) => string;
    addChoice: string;
    removeImage: (n: number) => string;
    post: string;
  }

  export interface BlessPostComposerProps extends BlessExpressionOptions {
    author?: { name: string; avatar?: string };
    max?: number;
    maxImages?: number;
    labels?: Partial<BlessPostComposerLabels>;
    value?: string;
    onpost?: (post: BlessNewPost) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onDestroy } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPostComposer.css";

  let {
    expression,
    expressionMotion,
    author,
    max = 280,
    maxImages = 4,
    labels,
    value = $bindable(""),
    onpost,
    class: className = "",
    ...rest
  }: BlessPostComposerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPostComposer");
  const t = $derived<BlessPostComposerLabels>({
    placeholder: "What is new?",
    left: (n: number) => `${n} characters left`,
    over: (n: number) => `${n} characters too many`,
    image: "Add images",
    poll: "Add a poll",
    choice: (n: number) => `Choice ${n}`,
    addChoice: "Add a choice",
    removeImage: (n: number) => `Remove image ${n}`,
    post: "Post",
    ...(pack() as Partial<BlessPostComposerLabels>),
    ...labels,
  });

  const uid = $props.id();
  const used = $derived([...new Intl.Segmenter().segment(value)].length);
  const left = $derived(max - used);

  type Img = { file: File; url: string };
  let images = $state<Img[]>([]);
  let poll = $state<string[] | undefined>(undefined);
  let fileInput = $state<HTMLInputElement | undefined>();

  function addImages(list: FileList | null) {
    for (const file of [...(list ?? [])].slice(0, maxImages - images.length)) {
      images.push({ file, url: URL.createObjectURL(file) });
    }
    if (fileInput) fileInput.value = "";
  }
  function removeImage(i: number) {
    URL.revokeObjectURL(images[i]!.url);
    images = images.filter((_, j) => j !== i);
  }

  onDestroy(() => images.forEach((im) => URL.revokeObjectURL(im.url)));

  const pollOk = $derived(!poll || poll.filter((c) => c.trim()).length >= 2);
  const canPost = $derived((used > 0 || images.length > 0) && left >= 0 && pollOk);

  function post() {
    if (!canPost) return;
    onpost?.({
      text: value.trim(),
      images: images.map((im) => im.file),
      poll: poll?.map((c) => c.trim()).filter(Boolean),
    });
  }
</script>

<form
  class={["bless-post", className].filter(Boolean).join(" ")}
  onsubmit={(e) => {
    e.preventDefault();
    post();
  }}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-post__main">
    {#if author}<BlessAvatar name={author.name} src={author.avatar} alt="" size="md" />{/if}
    <textarea
      bind:value
      class="bless-post__text"
      rows="3"
      aria-label={t.placeholder}
      placeholder={t.placeholder}
      aria-describedby={`${uid}-count`}
      aria-invalid={left < 0 || undefined}></textarea>
  </div>
  {#if images.length}
    <ul class="bless-post__images">
      {#each images as im, i (im.url)}
        <li class="bless-post__image">
          <img src={im.url} alt="" />
          <button
            type="button"
            class="bless-post__x"
            aria-label={t.removeImage(i + 1)}
            onclick={() => removeImage(i)}
          >
            ✕
          </button>
        </li>
      {/each}
    </ul>
  {/if}
  {#if poll}
    <fieldset class="bless-post__poll">
      <legend class="bless-post__legend">{t.poll}</legend>
      {#each poll as choice, i (i)}
        <input
          class="bless-post__choice"
          value={choice}
          aria-label={t.choice(i + 1)}
          placeholder={t.choice(i + 1)}
          maxlength="40"
          oninput={(e) => {
            poll![i] = (e.currentTarget as HTMLInputElement).value;
            poll = poll;
          }}
        />
      {/each}
      {#if poll.length < 4}
        <button type="button" class="bless-post__link" onclick={() => (poll = [...poll!, ""])}>
          + {t.addChoice}
        </button>
      {/if}
    </fieldset>
  {/if}
  <div class="bless-post__bar">
    <label
      class={["bless-post__tool", images.length >= maxImages ? "is-off" : ""]
        .filter(Boolean)
        .join(" ")}
      title={t.image}
    >
      <input
        bind:this={fileInput}
        type="file"
        accept="image/*"
        multiple
        class="bless-post__file"
        disabled={images.length >= maxImages}
        onchange={(e) => addImages((e.currentTarget as HTMLInputElement).files)}
      />
      <span aria-hidden="true">🖼︎</span><span class="bless-sr">{t.image}</span>
    </label>
    <button
      type="button"
      class="bless-post__tool"
      aria-pressed={!!poll}
      title={t.poll}
      onclick={() => (poll = poll ? undefined : ["", ""])}
    >
      <span aria-hidden="true">☰</span><span class="bless-sr">{t.poll}</span>
    </button>
    <span
      id={`${uid}-count`}
      class={[
        "bless-post__count",
        left < 0 ? "is-over" : "",
        left >= 0 && left <= 20 ? "is-near" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {left < 0 ? t.over(-left) : t.left(left)}
    </span>
    <BlessButton type="submit" size="sm" disabled={!canPost}>{t.post}</BlessButton>
  </div>
</form>
