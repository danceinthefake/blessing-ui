<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPasswordRule {
    label: string;
    test: (v: string) => boolean;
  }

  export interface BlessPasswordMeterProps extends BlessExpressionOptions {
    value: string;
    /** each passing rule adds one step; default: 8+ chars, lower+upper, digit, symbol */
    rules?: BlessPasswordRule[];
    labels?: string[];
    /** list the rules with pass / fail marks */
    showRules?: boolean;
    /** read after each rule for screen readers: [met, not met] */
    ruleState?: [string, string];
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPasswordMeter.css";

  const DEFAULT_RULES: BlessPasswordRule[] = [
    { label: "8+ characters", test: (v) => v.length >= 8 },
    { label: "Upper and lower case", test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
    { label: "A number", test: (v) => /\d/.test(v) },
    // any letter or digit in any script is not a symbol; `_` is
    { label: "A symbol", test: (v) => /[^\p{L}\p{N}\s]/u.test(v) },
  ];

  const DEFAULT_LABELS = ["Weak", "Fair", "Good", "Strong"];
  const DEFAULT_RULE_STATE: [string, string] = ["met", "not met"];

  let {
    expression,
    expressionMotion,
    value,
    rules = DEFAULT_RULES,
    labels = DEFAULT_LABELS,
    showRules = false,
    ruleState = DEFAULT_RULE_STATE,
    class: className = "",
    ...rest
  }: BlessPasswordMeterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const passed = $derived(rules.map((r) => r.test(value)));
  const score = $derived(passed.filter(Boolean).length);
  const label = $derived(
    value ? (labels[Math.min(labels.length - 1, Math.max(0, score - 1))] ?? "") : "",
  );
</script>

<div
  class={["bless-pwmeter", className].filter(Boolean).join(" ")}
  data-score={score}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-pwmeter__head">
    <meter
      class="bless-pwmeter__meter"
      value={score}
      min={0}
      max={rules.length}
      low={Math.ceil(rules.length / 2)}
      high={rules.length - 1}
      optimum={rules.length}
      aria-label={`Password strength: ${label || "none"}`}
    ></meter>
    <span class="bless-pwmeter__label" aria-live="polite">{label}</span>
  </div>
  {#if showRules}
    <ul role="list" class="bless-pwmeter__rules">
      {#each rules as r, i (r.label)}
        <li class={passed[i] ? "bless-pwmeter__rule--ok" : undefined}>
          <span aria-hidden="true">{passed[i] ? "✓" : "·"}</span>{" "}{r.label}
          <span class="bless-pwmeter__state bless-sr">{ruleState[passed[i] ? 0 : 1]}</span>
        </li>
      {/each}
    </ul>
  {/if}
</div>
