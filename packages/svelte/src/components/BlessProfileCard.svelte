<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessProfileStat {
    label: string;
    value: number;
  }

  export interface BlessProfileCardLabels {
    follow: string;
    following: string;
  }

  export interface BlessProfileCardProps extends BlessExpressionOptions {
    name: string;
    handle?: string;
    avatar?: string;
    cover?: string;
    bio?: string;
    stats?: BlessProfileStat[];
    href?: string;
    followable?: boolean;
    locale?: string;
    labels?: Partial<BlessProfileCardLabels>;
    following?: boolean;
    onfollowingchange?: (following: boolean) => void;
    actions?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessProfileCard.css";

  let {
    expression,
    expressionMotion,
    name,
    handle,
    avatar,
    cover,
    bio,
    stats = [],
    href,
    followable = false,
    locale = "en",
    labels,
    following = $bindable(false),
    onfollowingchange,
    actions,
    class: className = "",
    ...rest
  }: BlessProfileCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessProfileCard");
  const text = $derived<BlessProfileCardLabels>({
    follow: "Follow",
    following: "Following",
    ...(pack() as Partial<BlessProfileCardLabels>),
    ...labels,
  });

  const compact = $derived(
    new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
  );

  function toggleFollow() {
    following = !following;
    onfollowingchange?.(following);
  }
</script>

<article
  class={["bless-profile", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div
    class="bless-profile__cover"
    style={cover ? `background-image: url(${JSON.stringify(cover)})` : undefined}
    aria-hidden="true"
  ></div>
  <div class="bless-profile__body">
    <div class="bless-profile__top">
      <BlessAvatar class="bless-profile__avatar" src={avatar} {name} alt="" size="xl" />
      <div class="bless-profile__actions">
        {@render actions?.()}
        {#if followable}
          <BlessButton
            size="sm"
            variant={following ? "outline" : "solid"}
            aria-pressed={following}
            onclick={toggleFollow}
          >
            {following ? text.following : text.follow}
          </BlessButton>
        {/if}
      </div>
    </div>
    <h3 class="bless-profile__name">
      {#if href}<a class="bless-reference bless-card-link" {href}>{name}</a>{:else}{name}{/if}
    </h3>
    {#if handle}<p class="bless-profile__handle">{handle}</p>{/if}
    {#if bio}<p class="bless-profile__bio">{bio}</p>{/if}
    {#if stats.length}
      <dl class="bless-profile__stats">
        {#each stats as s (s.label)}
          <div>
            <dt>{s.label}</dt>
            <dd>{compact.format(s.value)}</dd>
          </div>
        {/each}
      </dl>
    {/if}
  </div>
</article>
