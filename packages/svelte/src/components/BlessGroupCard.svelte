<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessAvatarGroupItem } from "./BlessAvatarGroup.svelte";

  export type BlessGroupState = "none" | "requested" | "member";

  export interface BlessGroupCardLabels {
    join: string;
    request: string;
    requested: string;
    member: string;
    public: string;
    private: string;
    members: (count: string) => string;
  }

  export interface BlessGroupCardProps extends BlessExpressionOptions {
    name: string;
    href?: string;
    cover?: string;
    description?: string;
    members: number;
    faces?: BlessAvatarGroupItem[];
    private?: boolean;
    locale?: string;
    state?: BlessGroupState;
    labels?: Partial<BlessGroupCardLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatarGroup from "./BlessAvatarGroup.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessGroupCard.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    name,
    href,
    cover,
    description,
    members,
    faces,
    private: isPrivate = false,
    locale = "en",
    state = $bindable<BlessGroupState>("none"),
    labels,
    class: className = "",
    ...rest
  }: BlessGroupCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessGroupCard");
  const text = $derived<BlessGroupCardLabels>({
    join: "Join",
    request: "Ask to join",
    requested: "Request sent",
    member: "Joined",
    public: "Public group",
    private: "Private group",
    members: (n: string) => `${n} members`,
    ...(pack() as Partial<BlessGroupCardLabels>),
    ...labels,
  });

  const count = $derived(
    new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(
      members,
    ),
  );

  const label = $derived(
    state === "member"
      ? text.member
      : state === "requested"
        ? text.requested
        : isPrivate
          ? text.request
          : text.join,
  );

  function press() {
    state = state !== "none" ? "none" : isPrivate ? "requested" : "member";
  }
</script>

<article
  class={["bless-group", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-group__cover">
    {#if cover}
      <img src={cover} alt="" />
    {/if}
  </div>
  <div class="bless-group__body">
    <h3 class="bless-group__name">
      {#if href}
        <a class="bless-reference bless-card-link" {href}>{name}</a>
      {:else}
        {name}
      {/if}
    </h3>
    <p class="bless-group__meta">
      {isPrivate ? text.private : text.public} · {text.members(count)}
    </p>
    {#if description}
      <p class="bless-group__desc">{description}</p>
    {/if}
    <div class="bless-group__foot">
      {#if faces?.length}
        <BlessAvatarGroup items={faces} max={4} size="sm" />
      {/if}
      <BlessButton
        class="bless-group__join"
        size="sm"
        variant={state === "none" ? "solid" : "outline"}
        onclick={press}
      >
        {label}<span class="bless-sr">: {name}</span>
      </BlessButton>
    </div>
  </div>
</article>
