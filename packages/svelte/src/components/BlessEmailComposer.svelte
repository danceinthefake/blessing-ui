<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessEmailDraft {
    to: string[];
    cc: string[];
    subject: string;
    body: string;
  }

  export interface BlessEmailComposerLabels {
    title: string;
    to: string;
    cc: string;
    addCc: string;
    subject: string;
    body: string;
    send: string;
    discard: string;
    hint: string;
    noRecipient: string;
    bad: (addresses: string) => string;
  }

  export interface BlessEmailComposerProps extends BlessExpressionOptions {
    value?: BlessEmailDraft;
    labels?: Partial<BlessEmailComposerLabels>;
    onsend?: (draft: BlessEmailDraft) => void;
    ondiscard?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessInputTags from "./BlessInputTags.svelte";
  import "@blessing-ui/core/styles/components/BlessEmailComposer.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<BlessEmailDraft>({ to: [], cc: [], subject: "", body: "" }),
    labels,
    onsend,
    ondiscard,
    class: className = "",
    ...rest
  }: BlessEmailComposerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEmailComposer");
  const text = $derived<BlessEmailComposerLabels>({
    title: "New email",
    to: "To",
    cc: "Cc",
    addCc: "Add Cc",
    subject: "Subject",
    body: "Message",
    send: "Send",
    discard: "Discard",
    hint: "Press Enter or a comma after each address.",
    noRecipient: "Add at least one recipient.",
    bad: (a: string) => `These addresses are not valid: ${a}`,
    ...(pack() as Partial<BlessEmailComposerLabels>),
    ...labels,
  });

  const uid = $props.id();
  let ccOpened = $state(false);
  const showCc = $derived(ccOpened || value.cc.length > 0);
  let tried = $state(false);

  const valid = (a: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a);
  const bad = $derived([...value.to, ...value.cc].filter((a) => !valid(a)));
  const error = $derived(
    bad.length ? text.bad(bad.join(", ")) : tried && !value.to.length ? text.noRecipient : "",
  );

  function set(p: Partial<BlessEmailDraft>) {
    value = { ...value, ...p };
  }

  function send() {
    tried = true;
    if (!error) onsend?.(value);
  }
</script>

<form
  class={["bless-compose", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  novalidate
  onsubmit={(e) => {
    e.preventDefault();
    send();
  }}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-compose__row">
    <label class="bless-compose__label" for={`${uid}-to`}>{text.to}</label>
    <div class="bless-compose__tags">
      <BlessInputTags
        id={`${uid}-to`}
        label={text.to}
        bind:value={value.to}
        invalid={!!error && (value.to.some((a) => !valid(a)) || !value.to.length)}
        aria-describedby={`${uid}-hint ${uid}-err`}
      />
    </div>
    {#if !showCc}
      <button type="button" class="bless-compose__cc" onclick={() => (ccOpened = true)}>
        {text.addCc}
      </button>
    {/if}
  </div>
  {#if showCc}
    <div class="bless-compose__row">
      <label class="bless-compose__label" for={`${uid}-cc`}>{text.cc}</label>
      <div class="bless-compose__tags">
        <BlessInputTags
          id={`${uid}-cc`}
          label={text.cc}
          bind:value={value.cc}
          invalid={value.cc.some((a) => !valid(a))}
        />
      </div>
    </div>
  {/if}
  <p id={`${uid}-hint`} class="bless-compose__hint">{text.hint}</p>
  <div class="bless-compose__row">
    <label class="bless-compose__label" for={`${uid}-subject`}>{text.subject}</label>
    <input
      id={`${uid}-subject`}
      class="bless-compose__input"
      value={value.subject}
      oninput={(e) => set({ subject: (e.currentTarget as HTMLInputElement).value })}
    />
  </div>
  <textarea
    class="bless-compose__body"
    rows={8}
    aria-label={text.body}
    value={value.body}
    oninput={(e) => set({ body: (e.currentTarget as HTMLTextAreaElement).value })}></textarea>
  <p id={`${uid}-err`} class="bless-compose__error" role="alert">{error}</p>
  <div class="bless-compose__actions">
    <BlessButton type="submit">{text.send}</BlessButton>
    <BlessButton variant="ghost" onclick={() => ondiscard?.()}>{text.discard}</BlessButton>
  </div>
</form>
