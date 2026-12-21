<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessFieldSlotProps {
    id: string;
    error: string;
    describedby: string | undefined;
  }

  export interface BlessFieldProps extends BlessExpressionOptions {
    label?: string;
    hint?: string;
    required?: boolean;
    description?: string;
    /** explicit error; otherwise read from the control's validity after submit/blur */
    error?: string;
    /** the id of the control; read once, when the field mounts. Default: a new id */
    id?: string;
    /** the `name` of the control, for the messages of a form `schema`. Default: the first named control inside. */
    name?: string;
    class?: string;
    children?: Snippet<[BlessFieldSlotProps]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { getContext, onMount, untrack } from "svelte";
  import { provideField } from "../runes/useFieldId.svelte";
  import { blessFormKey, type BlessFormContext } from "./form";
  import BlessLabel from "./BlessLabel.svelte";
  import "@blessing-ui/core/styles/components/BlessField.css";

  let {
    expression,
    expressionMotion,
    label,
    hint,
    required = false,
    description,
    error,
    id: idProp,
    name,
    class: className = "",
    children,
    ...rest
  }: BlessFieldProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  // the id goes into the field context once, so it is fixed when the field mounts
  const uid = untrack(() => idProp ?? generatedId);
  let nativeError = $state("");
  let found = $state("");
  let root = $state<HTMLElement | undefined>();

  let form: BlessFormContext | undefined;
  try {
    form = getContext(blessFormKey);
  } catch {
    form = undefined;
  }

  const fieldName = $derived(name ?? found);
  const schemaError = $derived(fieldName ? (form?.errors.get(fieldName) ?? "") : "");
  const shownError = $derived(error || nativeError || schemaError);
  const describedby = $derived(
    [description && `${uid}-desc`, shownError && `${uid}-err`].filter(Boolean).join(" ") ||
      undefined,
  );

  provideField(
    uid,
    () => Boolean(shownError),
    () => describedby,
  );

  $effect(() => {
    if (!form) return;
    const clearNative = () => {
      nativeError = "";
    };
    form.resets.add(clearNative);
    return () => form.resets.delete(clearNative);
  });

  onMount(() => {
    found = root?.querySelector<HTMLInputElement>("[name]")?.name ?? "";
  });

  /** surface Constraint API messages — on blur only once the field has been typed in or the form submitted */
  function validate(e: Event) {
    const el = e.target as HTMLInputElement | null;
    if (!el) return;
    if (e.type === "blur" && !el.value && !form?.submitted) return;
    nativeError = el.validationMessage ?? "";
  }

  function onInput(e: Event) {
    if (nativeError) validate(e);
    if (fieldName) form?.clear(fieldName);
  }

  const slotProps = $derived<BlessFieldSlotProps>({
    id: uid,
    error: shownError,
    describedby,
  });
</script>

<div
  bind:this={root}
  class={["bless-field", shownError ? "bless-field--invalid" : "", className]
    .filter(Boolean)
    .join(" ")}
  onblurcapture={validate}
  oninvalidcapture={validate}
  oninput={onInput}
  {...rest}
  {...appearance}
>
  {#if label}
    <BlessLabel id={`${uid}-label`} for={uid} {required} {hint} class="bless-field__label">
      {label}
    </BlessLabel>
  {/if}
  {@render children?.(slotProps)}
  {#if description}
    <p id={`${uid}-desc`} class="bless-field__description">{description}</p>
  {/if}
  {#if shownError}
    <p id={`${uid}-err`} class="bless-field__error" role="alert">{shownError}</p>
  {/if}
</div>
