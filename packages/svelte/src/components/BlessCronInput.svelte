<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCronInputLabels {
    minute: string;
    hour: string;
    day: string;
    month: string;
    weekday: string;
    next: string;
    invalid: string;
  }

  export interface BlessCronInputProps extends BlessExpressionOptions {
    /** five fields separated by spaces, for example `0 9 * * 1-5` */
    value?: string;
    id?: string;
    /** how many next run times to show; 0 hides the list */
    count?: number;
    /** for the run times, for example `id-ID` */
    locale?: string;
    disabled?: boolean;
    labels?: Partial<BlessCronInputLabels>;
    onchange?: (value: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { blessCronNext, cronField } from "@blessing-ui/core/helpers/cron";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessCronInput.css";

  const KEYS = ["minute", "hour", "day", "month", "weekday"] as const;

  let {
    expression,
    expressionMotion,
    value = $bindable("* * * * *"),
    id,
    count = 3,
    locale,
    disabled = false,
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessCronInputProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCronInput");
  const text = $derived<BlessCronInputLabels>({
    minute: "Minute",
    hour: "Hour",
    day: "Day",
    month: "Month",
    weekday: "Weekday",
    next: "Next runs",
    invalid: "Check the marked part",
    ...(pack() as Partial<BlessCronInputLabels>),
    ...labels,
  });

  const uid = $props.id();
  const fieldId = useFieldId(() => id, uid);
  const fs = useFieldState();

  const parts = $derived.by(() => {
    const p = value.trim().split(/\s+/);
    return KEYS.map((_, i) => p[i] ?? "*");
  });
  const bad = $derived(parts.map((p, i) => !cronField(p, i)));

  function set(i: number, v: string) {
    const next = [...parts];
    next[i] = v.replace(/\s+/g, "") || "*";
    const joined = next.join(" ");
    value = joined;
    onchange?.(joined);
  }

  // Read the clock and time zone after mount so server and first client renders agree.
  let mounted = $state(false);
  $effect(() => {
    mounted = true;
  });

  const runs = $derived(
    mounted && count && !bad.includes(true) ? blessCronNext(value, new Date(), count) : [],
  );
  const fmt = $derived(
    new Intl.DateTimeFormat(locale, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  );
</script>

<div class={["bless-cron", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-cron__fields" role="group" aria-labelledby={fs.labelledby}>
    {#each KEYS as k, i (k)}
      <label class="bless-cron__part">
        <span class="bless-cron__name">{text[k]}</span>
        <input
          id={i === 0 ? fieldId() : undefined}
          class={["bless-cron__input", bad[i] ? "bless-cron__input--bad" : ""]
            .filter(Boolean)
            .join(" ")}
          value={parts[i]}
          {disabled}
          spellcheck="false"
          autocomplete="off"
          aria-invalid={bad[i] || fs.invalid ? "true" : undefined}
          aria-describedby={joinIds(`${uid}-out`, fs.describedby)}
          onchange={(e) => set(i, e.currentTarget.value)}
        />
      </label>
    {/each}
  </div>
  <div id={`${uid}-out`} class="bless-cron__out">
    {#if bad.includes(true)}
      <p class="bless-cron__invalid">{text.invalid}</p>
    {:else if runs.length}
      <span class="bless-cron__next">{text.next}</span>
      <ul class="bless-cron__runs" role="list">
        {#each runs as r (r.getTime())}
          <li>
            <time datetime={r.toISOString()}>{fmt.format(r)}</time>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</div>
