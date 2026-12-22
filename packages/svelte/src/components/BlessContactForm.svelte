<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessContactMessage {
    name: string;
    email: string;
    topic: string;
    message: string;
  }

  export interface BlessContactFormLabels {
    name: string;
    email: string;
    topic: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
    needName: string;
    needEmail: string;
    needMessage: string;
  }

  export interface BlessContactFormProps extends BlessExpressionOptions {
    /** the topics of the menu; without them, the form has no topic */
    topics?: string[];
    /** your part after the submit event: sending, sent, or error */
    state?: "idle" | "sending" | "sent" | "error";
    labels?: Partial<BlessContactFormLabels>;
    class?: string;
    onsubmit?: (message: BlessContactMessage) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessContactForm.css";

  const EMPTY_TOPICS: string[] = [];

  let {
    expression,
    expressionMotion,
    topics = EMPTY_TOPICS,
    state: formState = "idle",
    labels,
    class: className = "",
    onsubmit,
    ...rest
  }: BlessContactFormProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessContactForm");
  const text = $derived<BlessContactFormLabels>({
    name: "Your name",
    email: "Your email",
    topic: "Topic",
    message: "Message",
    send: "Send the message",
    sending: "Sending…",
    sent: "Thank you. We got your message and reply within two working days.",
    error: "The message did not go out. Try again, or write to us by email.",
    needName: "Enter your name.",
    needEmail: "Enter an email address, such as name@example.com.",
    needMessage: "Write a message.",
    ...(pack() as Partial<BlessContactFormLabels>),
    ...labels,
  });

  const id = $props.id();
  const v = $state({ name: "", email: "", topic: "", message: "" });
  let errors = $state<Record<string, string>>({});
  // a field that people do not see; a bot that fills it gets no message through
  let trap = $state("");
  let form = $state<HTMLFormElement | undefined>();

  // topics that load late, or change, keep a topic that is in the list
  $effect(() => {
    if (!topics.includes(v.topic)) {
      v.topic = topics[0] ?? "";
    }
  });

  function err(k: string) {
    return errors[k] ? `${id}-${k}-err` : undefined;
  }

  function check(f: HTMLFormElement) {
    const next: Record<string, string> = {};
    const el = (n: string) => f.elements.namedItem(n) as HTMLInputElement | null;
    if (!v.name.trim()) next.name = text.needName;
    const emailEl = el("email");
    if (!emailEl?.validity.valid || !v.email) next.email = text.needEmail;
    if (!v.message.trim()) next.message = text.needMessage;
    errors = next;
    const first = ["name", "email", "message"].find((k) => next[k]);
    if (first) el(first)?.focus();
    return !first;
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!form || !check(form) || formState === "sending") return;
    if (trap) return;
    onsubmit?.({
      name: v.name.trim(),
      email: v.email,
      topic: v.topic,
      message: v.message.trim(),
    });
  }
</script>

<div
  class={["bless-contact", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if formState === "sent"}
    <p class="bless-contact__sent" role="status">✓ {text.sent}</p>
  {:else}
    <form bind:this={form} class="bless-contact__form" novalidate onsubmit={handleSubmit}>
      <div class="bless-contact__row">
        <div class="bless-contact__field">
          <label for="{id}-name">{text.name}</label>
          <input
            id="{id}-name"
            bind:value={v.name}
            name="name"
            autocomplete="name"
            aria-invalid={!!errors.name || undefined}
            aria-describedby={err("name")}
          />
          {#if errors.name}
            <div id={err("name")} class="bless-contact__error">{errors.name}</div>
          {/if}
        </div>
        <div class="bless-contact__field">
          <label for="{id}-email">{text.email}</label>
          <input
            id="{id}-email"
            bind:value={v.email}
            name="email"
            type="email"
            autocomplete="email"
            aria-invalid={!!errors.email || undefined}
            aria-describedby={err("email")}
          />
          {#if errors.email}
            <div id={err("email")} class="bless-contact__error">{errors.email}</div>
          {/if}
        </div>
      </div>
      {#if topics.length}
        <div class="bless-contact__field">
          <label for="{id}-topic">{text.topic}</label>
          <select id="{id}-topic" bind:value={v.topic} name="topic">
            {#each topics as t (t)}
              <option value={t}>{t}</option>
            {/each}
          </select>
        </div>
      {/if}
      <div class="bless-contact__field">
        <label for="{id}-message">{text.message}</label>
        <textarea
          id="{id}-message"
          bind:value={v.message}
          name="message"
          rows={5}
          aria-invalid={!!errors.message || undefined}
          aria-describedby={err("message")}></textarea>
        {#if errors.message}
          <div id={err("message")} class="bless-contact__error">{errors.message}</div>
        {/if}
      </div>
      <input
        bind:value={trap}
        class="bless-contact__trap"
        name="website"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
      />
      {#if formState === "error"}
        <p class="bless-contact__failed" role="alert">{text.error}</p>
      {/if}
      <div>
        <button type="submit" aria-disabled={formState === "sending" || undefined}>
          {formState === "sending" ? text.sending : text.send}
        </button>
      </div>
    </form>
  {/if}
</div>
