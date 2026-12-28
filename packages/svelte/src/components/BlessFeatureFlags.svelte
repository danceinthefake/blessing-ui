<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFlag {
    key: string;
    name: string;
    description?: string;
    rollout?: number;
    env?: string;
  }

  export interface BlessFeatureFlagsLabels {
    title: string;
    rollout: (pct: number) => string;
    everyone: string;
    off: string;
  }

  export interface BlessFeatureFlagsProps extends BlessExpressionOptions {
    flags: BlessFlag[];
    enabled?: Record<string, boolean>;
    labels?: Partial<BlessFeatureFlagsLabels>;
    ontoggle?: (key: string, on: boolean) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSwitch from "./BlessSwitch.svelte";
  import "@blessing-ui/core/styles/components/BlessFeatureFlags.css";

  let {
    expression,
    expressionMotion,
    flags,
    enabled = $bindable<Record<string, boolean>>({}),
    labels,
    ontoggle,
    class: className = "",
    ...rest
  }: BlessFeatureFlagsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFeatureFlags");
  const text = $derived<BlessFeatureFlagsLabels>({
    title: "Feature flags",
    rollout: (p: number) => `${p}% of users`,
    everyone: "All users",
    off: "Off",
    ...(pack() as Partial<BlessFeatureFlagsLabels>),
    ...labels,
  });

  function set(key: string, on: boolean) {
    enabled = { ...enabled, [key]: on };
    ontoggle?.(key, on);
  }
</script>

<section
  class={["bless-flags", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-stagger bless-flags__list">
    {#each flags as f (f.key)}
      <li class={["bless-flags__item", enabled[f.key] ? "is-on" : ""].filter(Boolean).join(" ")}>
        <div class="bless-flags__main">
          <BlessSwitch
            checked={!!enabled[f.key]}
            onchange={(e: Event) => set(f.key, (e.currentTarget as HTMLInputElement).checked)}
          >
            {#snippet children()}
              <span class="bless-flags__name">{f.name}</span>
            {/snippet}
          </BlessSwitch>
          <code class="bless-flags__key">{f.key}</code>
          {#if f.env}
            <span class="bless-flags__env">{f.env}</span>
          {/if}
        </div>
        {#if f.description}
          <p class="bless-flags__desc">{f.description}</p>
        {/if}
        <div class="bless-flags__rollout">
          <span class="bless-flags__bar" aria-hidden="true">
            <span style:inline-size={`${enabled[f.key] ? (f.rollout ?? 100) : 0}%`}></span>
          </span>
          <span class="bless-flags__share">
            {!enabled[f.key]
              ? text.off
              : f.rollout === undefined || f.rollout >= 100
                ? text.everyone
                : text.rollout(f.rollout)}
          </span>
        </div>
      </li>
    {/each}
  </ul>
</section>
