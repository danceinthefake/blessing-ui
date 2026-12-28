<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  type Values = Record<string, unknown>;

  export interface BlessSavedFormLabels {
    found: (time: string) => string;
    resume: string;
    restart: string;
    saved: (time: string) => string;
    later: string;
    send: string;
  }

  export interface BlessSavedFormProps extends BlessExpressionOptions {
    /** the key of the draft in localStorage; make it unique for each form and each person */
    storageKey: string;
    /** the wait after the last change before a save, in milliseconds */
    delay?: number;
    locale?: string;
    labels?: Partial<BlessSavedFormLabels>;
    values?: Values;
    class?: string;
    onsubmit?: (values: Values) => void;
    onlater?: (values: Values) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onMount, untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSavedForm.css";

  let {
    expression,
    expressionMotion,
    storageKey,
    delay = 600,
    locale = "en",
    labels,
    values = $bindable<Values>({}),
    class: className = "",
    onsubmit,
    onlater,
    children,
    ...rest
  }: BlessSavedFormProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSavedForm");
  const text = $derived<BlessSavedFormLabels>({
    found: (t: string) => `You have a draft from ${t}. Do you want to go on with it?`,
    resume: "Go on with the draft",
    restart: "Start again",
    saved: (t: string) => `Draft saved at ${t}`,
    later: "Save and come back later",
    send: "Send",
    ...(pack() as Partial<BlessSavedFormLabels>),
    ...labels,
  });

  const time = (ms: number) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(ms);

  const read = (): { values: Values; at: number } | undefined => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : undefined;
    } catch {
      return undefined;
    }
  };
  const write = (v?: Values) => {
    try {
      if (v) localStorage.setItem(storageKey, JSON.stringify({ values: v, at: Date.now() }));
      else localStorage.removeItem(storageKey);
      return true;
    } catch {
      return false;
    }
  };

  let draft = $state<{ values: Values; at: number } | undefined>();
  let savedAt = $state<number | undefined>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let ready = false;

  function stopTimer() {
    clearTimeout(timer);
    timer = undefined;
  }

  function save() {
    stopTimer();
    if (write(values)) savedAt = Date.now();
  }

  onMount(() => {
    const d = read();
    if (d && JSON.stringify(d.values) !== JSON.stringify(values)) draft = d;
    ready = true;
    // the person can leave before the delay ends: keep the last change
    return () => {
      if (timer) save();
    };
  });

  // Like a watch: the first run only starts tracking `values`, and only a later change saves.
  let tracking = false;
  $effect(() => {
    JSON.stringify(values);
    if (!tracking) {
      tracking = true;
      return;
    }
    // no save while the person still has to choose about an old draft
    if (!ready || untrack(() => draft)) return;
    stopTimer();
    timer = setTimeout(save, delay);
  });

  function resume() {
    values = { ...draft!.values };
    draft = undefined;
  }

  function restart() {
    write();
    draft = undefined;
  }

  function later() {
    save();
    onlater?.(values);
  }

  function submit(e: Event) {
    e.preventDefault();
    stopTimer();
    write();
    savedAt = undefined;
    onsubmit?.(values);
  }
</script>

<form
  class={["bless-saved", className].filter(Boolean).join(" ")}
  onsubmit={submit}
  {...rest}
  {...expressionFrame()}
>
  {#if draft}
    <div class="bless-saved__draft" role="alert">
      <span>{text.found(time(draft.at))}</span>
      <span class="bless-saved__choose">
        <button type="button" class="is-main" onclick={resume}>{text.resume}</button>
        <button type="button" onclick={restart}>{text.restart}</button>
      </span>
    </div>
  {/if}
  {@render children?.()}
  <div class="bless-saved__foot">
    <button type="submit" class="is-main">{text.send}</button>
    <button type="button" onclick={later}>{text.later}</button>
    <span class="bless-saved__status" role="status">
      {savedAt ? text.saved(time(savedAt)) : ""}
    </span>
  </div>
</form>
