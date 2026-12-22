<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessFileInputLabels {
    remove: (name: string) => string;
  }

  export interface BlessFileInputProps extends BlessExpressionOptions {
    value?: File[];
    id?: string;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    /** drop zone copy */
    label?: string;
    hint?: string;
    /** show the chosen files under the zone */
    list?: boolean;
    labels?: Partial<BlessFileInputLabels>;
    class?: string;
    onchange?: (files: File[]) => void;
    icon?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { fileSize } from "@blessing-ui/core/utils/fileSize";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessFileInput.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<File[]>([]),
    id,
    accept,
    multiple = false,
    disabled = false,
    invalid = false,
    label = "Drop files here or click to browse",
    hint,
    list = true,
    labels,
    class: className = "",
    onchange,
    icon,
    children,
    ...rest
  }: BlessFileInputProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFileInput");
  const text = $derived<BlessFileInputLabels>({
    remove: (n: string) => `Remove ${n}`,
    ...(pack() as Partial<BlessFileInputLabels>),
    ...labels,
  });

  const uid = $props.id();
  const fieldId = useFieldId(() => id, uid);
  const fs = useFieldState();
  let inputEl = $state<HTMLInputElement | undefined>(undefined);
  let listEl = $state<HTMLElement | undefined>(undefined);
  let over = $state(false);

  const isInvalid = $derived(invalid || fs.invalid);
  const describedBy = $derived(
    joinIds(
      fs.describedby,
      typeof rest["aria-describedby"] === "string" ? rest["aria-describedby"] : undefined,
    ),
  );

  /** does the file match the accept list: mime, `image/*`, or `.ext` */
  function accepts(f: File): boolean {
    if (!accept) return true;
    const ext = "." + f.name.split(".").pop()!.toLowerCase();
    return accept.split(",").some((raw) => {
      const a = raw.trim().toLowerCase();
      if (!a) return false;
      if (a.startsWith(".")) return a === ext;
      if (a.endsWith("/*")) return f.type.startsWith(a.slice(0, -1));
      return f.type === a;
    });
  }

  function take(filesList: FileList | null) {
    const files = Array.from(filesList ?? []).filter(accepts);
    const next = multiple ? [...value, ...files] : files.slice(0, 1);
    value = next;
    onchange?.(next);
  }

  function onDragOver(e: DragEvent) {
    e.preventDefault();
    if (!disabled) over = true;
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    over = false;
    if (!disabled) take(e.dataTransfer?.files ?? null);
  }

  // the focused × goes with its row: hand focus to the next row's ×, or back to the input
  async function remove(i: number) {
    const next = value.filter((_, k) => k !== i);
    value = next;
    onchange?.(next);
    if (inputEl) inputEl.value = "";
    await tick();
    const xs = listEl?.querySelectorAll<HTMLButtonElement>(".bless-file__remove") ?? [];
    (xs[Math.min(i, xs.length - 1)] ?? inputEl)?.focus();
  }
</script>

<div
  class={[
    "bless-file",
    disabled ? "bless-file--disabled" : "",
    isInvalid ? "bless-file--invalid" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...expressionFrame()}
>
  <label
    for={fieldId()}
    class={["bless-file__zone", over ? "bless-file__zone--over" : ""].filter(Boolean).join(" ")}
    ondragover={onDragOver}
    ondragleave={() => {
      over = false;
    }}
    ondrop={onDrop}
  >
    <input
      {...rest}
      id={fieldId()}
      bind:this={inputEl}
      type="file"
      class="bless-file__input"
      {accept}
      {multiple}
      {disabled}
      aria-invalid={isInvalid || undefined}
      aria-describedby={describedBy}
      onchange={(e) => take(e.currentTarget.files)}
    />
    <span class="bless-file__icon" aria-hidden="true">
      {#if icon}
        {@render icon()}
      {:else}
        ⇪
      {/if}
    </span>
    <span class="bless-file__label">
      {#if children}
        {@render children()}
      {:else}
        {label}
      {/if}
    </span>
    {#if hint}
      <span class="bless-file__hint">{hint}</span>
    {/if}
  </label>
  {#if list && value.length}
    <ul role="list" bind:this={listEl} class="bless-file__list">
      {#each value as f, i (f.name + i)}
        <li class="bless-file__item">
          <span class="bless-file__name">{f.name}</span>
          <span class="bless-file__size">{fileSize(f.size)}</span>
          <button
            type="button"
            class="bless-file__remove"
            aria-label={text.remove(f.name)}
            onclick={() => remove(i)}
          >
            <BlessIcon name="close" size="xs" />
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>
