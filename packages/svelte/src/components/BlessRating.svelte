<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRatingProps extends BlessExpressionOptions {
    max?: number;
    name?: string;
    label?: string;
    readonly?: boolean;
    disabled?: boolean;
    size?: "sm" | "md" | "lg";
    icon?: string;
    value?: number;
    onchange?: (value: number) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessRating.css";

  let {
    expression,
    expressionMotion,
    max = 5,
    name: nameProp,
    label = "Rating",
    readonly = false,
    disabled = false,
    size = "md",
    icon = "★",
    value = $bindable(0),
    onchange,
    class: className = "",
    ...rest
  }: BlessRatingProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const uid = $props.id();
  const name = () => nameProp ?? uid;
  let hover = $state(0);

  function mark(n: number) {
    if (n <= (hover || value)) return icon;
    if (icon === "★") return "☆";
    if (icon === "♥") return "♡";
    return icon;
  }

  function pick(n: number) {
    hover = 0;
    const next = value === n ? 0 : n;
    value = next;
    onchange?.(next);
  }
</script>

{#if readonly}
  <span
    class={["bless-rating", "bless-rating--readonly", `bless-rating--${size}`, className]
      .filter(Boolean)
      .join(" ")}
    role="img"
    aria-label={`${label}: ${value} of ${max}`}
    {...rest}
    {...expressionFrame()}
  >
    {#each Array.from({ length: max }, (_, i) => i + 1) as n (n)}
      <span
        class={["bless-rating__star", n <= value ? "bless-rating__star--on" : ""]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      >
        {mark(n)}
      </span>
    {/each}
  </span>
{:else}
  <fieldset
    class={[
      "bless-rating",
      `bless-rating--${size}`,
      disabled ? "bless-rating--disabled" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
    {disabled}
    onpointerleave={() => (hover = 0)}
    {...rest}
    {...expressionFrame()}
  >
    <legend class="bless-rating__legend bless-sr">{label}</legend>
    {#each Array.from({ length: max }, (_, i) => i + 1) as n (n)}
      <label
        class={[
          "bless-rating__star",
          !hover && n <= value ? "bless-rating__star--on" : "",
          hover && n <= hover ? "bless-rating__star--preview" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onpointerenter={(event) => {
          if (!disabled && event.pointerType === "mouse") hover = n;
        }}
      >
        <input
          class="bless-rating__input"
          type="radio"
          name={name()}
          value={n}
          checked={value === n}
          aria-label={`${n} of ${max}`}
          onkeydown={(event) => {
            hover = 0;
            // Browsers differ on whether Space clicks a checked radio.
            if (event.key === " " && (event.repeat || value === n)) {
              event.preventDefault();
              if (!event.repeat) pick(n);
            }
          }}
          onchange={() => pick(n)}
          onclick={() => value === n && pick(n)}
        />
        <span aria-hidden="true">{mark(n)}</span>
      </label>
    {/each}
  </fieldset>
{/if}
