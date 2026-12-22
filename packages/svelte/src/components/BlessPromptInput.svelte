<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPromptInputLabels {
    label: string;
    placeholder: string;
    send: string;
    stop: string;
    attach: string;
    remove: string;
  }

  export interface BlessPromptInputProps extends BlessExpressionOptions {
    busy?: boolean;
    disabled?: boolean;
    attach?: boolean | string;
    maxRows?: number;
    labels?: Partial<BlessPromptInputLabels>;
    value?: string;
    files?: File[];
    onsend?: (message: { text: string; files: File[] }) => void;
    onstop?: () => void;
    actions?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fileSize } from "@blessing-ui/core/utils/fileSize";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAttachment from "./BlessAttachment.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessPromptInput.css";

  let {
    expression,
    expressionMotion,
    busy = false,
    disabled = false,
    attach = false,
    maxRows = 8,
    labels,
    value = $bindable(""),
    files = $bindable<File[]>([]),
    onsend,
    onstop,
    actions,
    class: className = "",
    ...rest
  }: BlessPromptInputProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPromptInput");
  const text = $derived<BlessPromptInputLabels>({
    label: "Message",
    placeholder: "Ask anything",
    send: "Send",
    stop: "Stop",
    attach: "Attach files",
    remove: "Remove",
    ...(pack() as Partial<BlessPromptInputLabels>),
    ...labels,
  });

  let picker = $state<HTMLInputElement | undefined>();
  let box = $state<HTMLTextAreaElement | undefined>();

  const canSend = $derived(!disabled && !busy && (!!value.trim() || files.length > 0));
  const accept = $derived(typeof attach === "string" ? attach : undefined);

  function send() {
    if (!canSend) return;
    onsend?.({ text: value.trim(), files });
    value = "";
    files = [];
    box?.focus();
  }
  function onKey(e: KeyboardEvent) {
    if (e.key !== "Enter" || e.shiftKey || isComposing(e)) return;
    e.preventDefault();
    send();
  }
  function add(list: FileList | null | undefined) {
    if (list?.length) files = [...files, ...list];
  }
  function onPick(e: Event) {
    const input = e.target as HTMLInputElement;
    add(input.files);
    input.value = "";
  }
</script>

<div
  class={["bless-prompt", disabled ? "bless-prompt--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  ondragover={(e) => attach && e.preventDefault()}
  ondrop={(e) => {
    if (!attach) return;
    e.preventDefault();
    add(e.dataTransfer?.files);
  }}
  {...rest}
  {...expressionFrame()}
>
  {#if files.length}
    <ul role="list" class="bless-prompt__files">
      {#each files as f, i (`${f.name}-${i}`)}
        <li>
          <BlessAttachment
            name={f.name}
            description={fileSize(f.size)}
            size="sm"
            removable
            labels={{ remove: `${text.remove} ${f.name}` }}
            onremove={() => (files = files.filter((_, k) => k !== i))}
          />
        </li>
      {/each}
    </ul>
  {/if}
  <textarea
    bind:this={box}
    bind:value
    class="bless-prompt__box"
    rows="1"
    style={`--_rows: ${maxRows}`}
    {disabled}
    aria-label={text.label}
    placeholder={text.placeholder}
    onkeydown={onKey}></textarea>
  <div class="bless-prompt__bar">
    {#if attach}
      <BlessButton
        variant="ghost"
        size="sm"
        icon
        {disabled}
        aria-label={text.attach}
        onclick={() => picker?.click()}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path
            d="M11 4.5 5.8 9.7a1.2 1.2 0 0 0 1.7 1.7l5.2-5.2a2.6 2.6 0 0 0-3.6-3.6L3.8 7.9a4 4 0 0 0 5.6 5.6L13.5 9.5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </BlessButton>
      <input bind:this={picker} type="file" multiple {accept} hidden onchange={onPick} />
    {/if}
    {@render actions?.()}
    {#if busy}
      <BlessButton
        class="bless-prompt__go"
        size="sm"
        icon
        aria-label={text.stop}
        onclick={() => onstop?.()}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <rect x="4" y="4" width="8" height="8" fill="currentColor" />
        </svg>
      </BlessButton>
    {:else}
      <BlessButton
        class="bless-prompt__go"
        size="sm"
        icon
        color="accent"
        disabled={!canSend}
        aria-label={text.send}
        onclick={send}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path
            d="M8 13V3M3.5 7.5 8 3l4.5 4.5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </BlessButton>
    {/if}
  </div>
</div>
