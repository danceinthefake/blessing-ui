<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessReportDialogLabels {
    title: (subject: string) => string;
    why: string;
    note: string;
    send: string;
    cancel: string;
    missing: string;
    thanks: string;
    thanksBody: string;
    close: string;
  }

  export interface BlessReportDialogProps extends BlessExpressionOptions {
    subject?: string;
    reasons?: string[];
    open?: boolean;
    labels?: Partial<BlessReportDialogLabels>;
    onreport?: (reason: string, note: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessModal from "./BlessModal.svelte";
  import "@blessing-ui/core/styles/components/BlessReportDialog.css";

  let {
    expression,
    expressionMotion,
    subject = "this post",
    reasons = [
      "Spam",
      "Harassment or hate",
      "Violence or danger",
      "False information",
      "Something else",
    ],
    open = $bindable(false),
    labels,
    onreport,
    class: className = "",
    ...rest
  }: BlessReportDialogProps = $props();

  const pack = useLabelPack("BlessReportDialog");
  const text = $derived<BlessReportDialogLabels>({
    title: (s: string) => `Report ${s}`,
    why: "Why do you report it?",
    note: "Tell us more (optional)",
    send: "Send the report",
    cancel: "Cancel",
    missing: "Pick a reason.",
    thanks: "Thank you",
    thanksBody: "We will look at it. The person does not see who reported it.",
    close: "Close",
    ...(pack() as Partial<BlessReportDialogLabels>),
    ...labels,
  });

  const uid = $props.id();
  let reason = $state("");
  let note = $state("");
  let tried = $state(false);
  let done = $state(false);

  $effect(() => {
    if (open) {
      reason = "";
      note = "";
      tried = false;
      done = false;
    }
  });

  function send(form: HTMLFormElement) {
    tried = true;
    if (!reason) {
      form.querySelector("input")?.focus();
      return;
    }
    onreport?.(reason, note.trim());
    done = true;
  }
</script>

<BlessModal
  bind:open
  size="sm"
  title={done ? text.thanks : text.title(subject)}
  class={className}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#if done}
    <div class="bless-report__done" role="status" tabindex="-1" {@attach (node) => node.focus()}>
      <p>{text.thanksBody}</p>
      <BlessButton onclick={() => (open = false)}>{text.close}</BlessButton>
    </div>
  {:else}
    <form
      class="bless-report"
      novalidate
      onsubmit={(e) => {
        e.preventDefault();
        send(e.currentTarget);
      }}
    >
      <fieldset
        class="bless-report__set"
        role="radiogroup"
        aria-invalid={tried && !reason ? "true" : undefined}
        aria-describedby={`${uid}-err`}
      >
        <legend class="bless-report__legend">{text.why}</legend>
        {#each reasons as r (r)}
          <label class="bless-report__reason">
            <input type="radio" name={`${uid}-reason`} value={r} bind:group={reason} />
            {r}
          </label>
        {/each}
      </fieldset>
      <p id={`${uid}-err`} class="bless-report__error" role="alert">
        {tried && !reason ? text.missing : ""}
      </p>
      <label class="bless-report__field">
        <span>{text.note}</span>
        <textarea bind:value={note} rows="3"></textarea>
      </label>
      <div class="bless-report__actions">
        <BlessButton type="submit">{text.send}</BlessButton>
        <BlessButton variant="ghost" onclick={() => (open = false)}>{text.cancel}</BlessButton>
      </div>
    </form>
  {/if}
</BlessModal>
