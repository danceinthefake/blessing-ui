<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCallPerson {
    id: string;
    name: string;
    avatar?: string;
    muted?: boolean;
    /** the camera is off: the tile shows the avatar */
    cameraOff?: boolean;
    speaking?: boolean;
  }

  export interface BlessCallScreenLabels {
    title: string;
    mute: string;
    camera: string;
    share: string;
    leave: string;
    muted: string;
    speaking: string;
    controls: string;
  }

  export interface BlessCallScreenProps extends BlessExpressionOptions {
    people: BlessCallPerson[];
    /** the time in the call, as text, for example "12:04" */
    elapsed?: string;
    muted?: boolean;
    camera?: boolean;
    sharing?: boolean;
    labels?: Partial<BlessCallScreenLabels>;
    class?: string;
    onleave?: () => void;
    video?: Snippet<[{ person: BlessCallPerson }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessCallScreen.css";

  let {
    expression,
    expressionMotion,
    people,
    elapsed,
    muted = $bindable(false),
    camera = $bindable(true),
    sharing = $bindable(false),
    labels,
    class: className = "",
    onleave,
    video,
    ...rest
  }: BlessCallScreenProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCallScreen");
  const text = $derived<BlessCallScreenLabels>({
    title: "Call",
    mute: "Mute",
    camera: "Camera",
    share: "Share the screen",
    leave: "Leave the call",
    muted: "muted",
    speaking: "speaking",
    controls: "Call controls",
    ...(pack() as Partial<BlessCallScreenLabels>),
    ...labels,
  });

  const cols = $derived(people.length > 4 ? 3 : people.length > 1 ? 2 : 1);
</script>

<section
  class={["bless-call", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-call__grid" style={`--_cols: ${cols}`}>
    {#each people as p (p.id)}
      <li class={["bless-call__tile", p.speaking ? "is-speaking" : ""].filter(Boolean).join(" ")}>
        <div class="bless-call__video">
          {#if !p.cameraOff && video}
            {@render video({ person: p })}
          {:else if p.cameraOff || !video}
            <BlessAvatar name={p.name} src={p.avatar} alt="" size="xl" />
          {/if}
        </div>
        <span class="bless-call__name">
          {p.name}{#if p.muted}<span class="bless-call__state">
              , {text.muted}
            </span>{/if}{#if p.speaking}<span class="bless-call__state">
              , {text.speaking}
            </span>{/if}
        </span>
      </li>
    {/each}
  </ul>
  <div class="bless-call__bar" role="group" aria-label={text.controls}>
    {#if elapsed}
      <span class="bless-call__time">{elapsed}</span>
    {/if}
    <button
      type="button"
      class="bless-call__btn"
      aria-pressed={muted}
      onclick={() => (muted = !muted)}
    >
      <span aria-hidden="true">{muted ? "✕" : "🎤︎"}</span>
      {text.mute}
    </button>
    <button
      type="button"
      class="bless-call__btn"
      aria-pressed={camera}
      onclick={() => (camera = !camera)}
    >
      <span aria-hidden="true">{camera ? "📷︎" : "⊘"}</span>
      {text.camera}
    </button>
    <button
      type="button"
      class="bless-call__btn"
      aria-pressed={sharing}
      onclick={() => (sharing = !sharing)}
    >
      <span aria-hidden="true">⇪</span>
      {text.share}
    </button>
    <button type="button" class="bless-call__btn is-leave" onclick={() => onleave?.()}>
      <span aria-hidden="true">✆</span>
      {text.leave}
    </button>
  </div>
</section>
