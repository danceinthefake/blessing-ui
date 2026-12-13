<script module lang="ts">
  export interface BlessFollowButtonLabels {
    follow: string;
    following: string;
    followers: (count: string) => string;
    followed: (name: string) => string;
    unfollowed: (name: string) => string;
  }

  export interface BlessFollowButtonProps {
    /** the person or page to follow, for screen readers */
    name: string;
    /** whether the reader follows the target */
    value?: boolean;
    /** the number of followers, without the reader */
    followers?: number;
    locale?: string;
    labels?: Partial<BlessFollowButtonLabels>;
    onchange?: (following: boolean) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  // The words change from Follow to Following, so the button has no aria-pressed:
  // a toggle with a name that changes would say the state twice.
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessFollowButton.css";
  import { useLabelPack } from "../runes/useLabels.svelte";

  let {
    name,
    value = $bindable(false),
    followers,
    locale = "en",
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessFollowButtonProps = $props();

  const pack = useLabelPack("BlessFollowButton");
  const text = $derived<BlessFollowButtonLabels>({
    follow: "Follow",
    following: "Following",
    followers: (n: string) => `${n} followers`,
    followed: (n: string) => `You follow ${n}.`,
    unfollowed: (n: string) => `You no longer follow ${n}.`,
    ...(pack() as Partial<BlessFollowButtonLabels>),
    ...labels,
  });

  // the reader counts once they follow
  const count = $derived(
    followers === undefined
      ? ""
      : new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(
          followers + (value ? 1 : 0),
        ),
  );

  let said = $state("");

  function toggle() {
    const next = !value;
    value = next;
    said = next ? text.followed(name) : text.unfollowed(name);
    onchange?.(next);
  }
</script>

<span class={["bless-follow", className].filter(Boolean).join(" ")} {...rest}>
  <button
    type="button"
    class={["bless-follow__button", value ? "is-on" : ""].filter(Boolean).join(" ")}
    onclick={toggle}
  >
    <span aria-hidden="true">{value ? "✓" : "+"}</span>
    {value ? text.following : text.follow}<span class="bless-sr">: {name}</span>
  </button>
  {#if count}
    <span class="bless-follow__count">{text.followers(count)}</span>
  {/if}
  <span class="bless-sr" role="status">{said}</span>
</span>
