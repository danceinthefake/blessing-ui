<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessModel {
    id: string;
    name: string;
    description?: string;
    speed?: number;
    cost?: number;
    tags?: string[];
    disabled?: boolean;
  }

  export interface BlessModelPickerLabels {
    label: string;
    choose: string;
    speed: (level: number) => string;
    cost: (level: number) => string;
  }

  export interface BlessModelPickerProps extends BlessExpressionOptions {
    models: BlessModel[];
    value?: string;
    labels?: Partial<BlessModelPickerLabels>;
    class?: string;
    onchange?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessListbox from "./BlessListbox.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessModelPicker.css";

  let {
    expression,
    expressionMotion,
    models,
    value = $bindable<string | undefined>(),
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessModelPickerProps = $props();

  const pack = useLabelPack("BlessModelPicker");
  const text = $derived<BlessModelPickerLabels>({
    label: "Model",
    choose: "Choose a model",
    speed: (n: number) => `speed ${n} of 3`,
    cost: (n: number) => `cost ${n} of 3`,
    ...(pack() as Partial<BlessModelPickerLabels>),
    ...labels,
  });

  let open = $state(false);
  let panel = $state<HTMLElement | undefined>();

  const current = $derived(models.find((m) => m.id === value));
  const options = $derived(
    models.map((m) => ({ value: m.id, label: m.name, disabled: m.disabled })),
  );

  function byId(id: string) {
    return models.find((m) => m.id === id)!;
  }

  function pick(id: string | number | undefined) {
    if (typeof id !== "string") return;
    value = id;
    open = false;
    onchange?.(id);
  }

  $effect(() => {
    if (!open) return;
    tick().then(() => panel?.querySelector<HTMLElement>(".bless-listbox")?.focus());
  });

  const dots = (n: number) => "●".repeat(n) + "○".repeat(3 - n);
</script>

<BlessPopover
  bind:open
  placement="bottom-start"
  title={text.choose}
  class={["bless-modelpick__panel", className].filter(Boolean).join(" ")}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#snippet trigger()}
    <button type="button" class="bless-modelpick" aria-expanded={open}>
      <span class="bless-sr">{text.label}: </span>
      <span class="bless-modelpick__name">{current?.name ?? text.choose}</span>
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
        <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.5" />
      </svg>
    </button>
  {/snippet}
  <div bind:this={panel}>
    <BlessListbox
      bind:value
      {options}
      label={text.choose}
      onchange={(v) => pick(v as string | undefined)}
    >
      {#snippet children({ option })}
        <span class="bless-modelpick__option">
          <span class="bless-modelpick__head">
            <strong>{option.label}</strong>
            {#each byId(option.value as string).tags ?? [] as t (t)}
              <span class="bless-modelpick__tag">{t}</span>
            {/each}
          </span>
          {#if byId(option.value as string).description}
            <span class="bless-modelpick__desc">{byId(option.value as string).description}</span>
          {/if}
          <span class="bless-modelpick__marks">
            {#if byId(option.value as string).speed}
              {@const sp = byId(option.value as string).speed!}
              <span title={text.speed(sp)}>
                <span aria-hidden="true">⚡{dots(sp)}</span>
                <span class="bless-sr">{text.speed(sp)}</span>
              </span>
            {/if}
            {#if byId(option.value as string).cost}
              {@const co = byId(option.value as string).cost!}
              <span title={text.cost(co)}>
                <span aria-hidden="true">$ {dots(co)}</span>
                <span class="bless-sr">{text.cost(co)}</span>
              </span>
            {/if}
          </span>
        </span>
      {/snippet}
    </BlessListbox>
  </div>
</BlessPopover>
