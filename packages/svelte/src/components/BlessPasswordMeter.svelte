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

  import type { BlessLabelsFull } from "@blessing-ui/core/locales/types";
  import { useLabelPack } from "../runes/useLabels.svelte";

  const pack = useLabelPack("BlessPasswordMeter");
  const text = $derived<BlessLabelsFull["BlessPasswordMeter"]>({
    length: "8+ characters",
    mixedCase: "Upper and lower case",
    number: "A number",
    symbol: "A symbol",
    weak: "Weak",
    fair: "Fair",
    good: "Good",
    strong: "Strong",
    met: "met",
    unmet: "not met",
    none: "none",
    strength: (level) => `Password strength: ${level}`,
    ...pack(),
  });

  const defaultRules = $derived<BlessPasswordRule[]>([
    { label: text.length, test: (v) => v.length >= 8 },
    { label: text.mixedCase, test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
    { label: text.number, test: (v) => /\d/.test(v) },
    // any letter or digit in any script is not a symbol; `_` is
    { label: text.symbol, test: (v) => /[^\p{L}\p{N}\s]/u.test(v) },
  ]);

  let {
    expression,
    expressionMotion,
    value,
    rules: customRules,
    labels: customLabels,
    showRules = false,
    ruleState: customRuleState,
    class: className = "",
    ...rest
  }: BlessPasswordMeterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const rules = $derived(customRules ?? defaultRules);
  const labels = $derived(customLabels ?? [text.weak, text.fair, text.good, text.strong]);
  const ruleState = $derived(customRuleState ?? [text.met, text.unmet]);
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
      aria-label={text.strength(label || text.none)}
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
