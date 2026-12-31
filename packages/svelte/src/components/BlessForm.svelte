<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessSchema } from "@blessing-ui/core/helpers/schema";

  export { blessFormKey, type BlessFormContext } from "./form";
  export type { BlessSchema } from "@blessing-ui/core/helpers/schema";

  export interface BlessFormSlotProps {
    submitted: boolean;
    errors: Record<string, string>;
    pending: boolean;
  }

  export interface BlessFormProps extends BlessExpressionOptions {
    /**
     * A Standard Schema (Zod, Valibot, ArkType...) checked after the browser checks pass. Its messages
     * show in the matching `BlessField`, by the `name` of the control. Form data is text, so use the
     * schema's own coercion for numbers and dates.
     */
    schema?: BlessSchema;
    /** `value` is what the schema returned (with its coercion), or the form data as an object */
    onsubmit?: (data: FormData, event: SubmitEvent, value: unknown) => void;
    oninvalid?: (form: HTMLFormElement) => void;
    class?: string;
    children?: Snippet<[BlessFormSlotProps]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { onDestroy, setContext, tick } from "svelte";
  import { SvelteMap } from "svelte/reactivity";
  import { formValues, issuesToErrors } from "@blessing-ui/core/helpers/schema";
  import { blessFormKey, type BlessFormContext } from "./form";
  import "@blessing-ui/core/styles/components/BlessForm.css";

  let {
    expression,
    expressionMotion,
    schema,
    onsubmit,
    oninvalid,
    class: className = "",
    children,
    ...rest
  }: BlessFormProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  let formEl = $state<HTMLFormElement | undefined>(undefined);
  let submitted = $state(false);
  let pending = $state(false);
  let attempt = 0;
  onDestroy(() => {
    attempt++;
  });
  const resets = new Set<() => void>();
  const errorMap = new SvelteMap<string, string>();
  const errors = $derived<Record<string, string>>(Object.fromEntries(errorMap));

  function clear(name: string) {
    errorMap.delete(name);
  }

  const ctx: BlessFormContext = {
    get submitted() {
      return submitted;
    },
    resets,
    errors: errorMap,
    clear,
  };

  setContext(blessFormKey, ctx);

  export function reset() {
    formEl?.reset();
  }

  export function getElement(): HTMLFormElement | undefined {
    return formEl;
  }

  // A native reset rewrites the fields in the page, but bound inputs do not hear about it.
  // The reset event fires before the fields change, so on the next task replay input/change on each
  // control and every binding reads what the reset left.
  function onReset() {
    attempt++;
    pending = false;
    submitted = false;
    errorMap.clear();
    for (const fn of resets) fn();
    setTimeout(() => {
      for (const el of Array.from(formEl?.elements ?? []) as HTMLInputElement[]) {
        if (
          el.type === "hidden" ||
          el.type === "submit" ||
          el.type === "reset" ||
          el.type === "button"
        ) {
          continue;
        }
        el.dispatchEvent(
          new Event(el.type === "checkbox" || el.type === "radio" ? "change" : "input", {
            bubbles: true,
          }),
        );
        if (el.tagName === "SELECT") {
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
    });
  }

  async function onSubmit(e: SubmitEvent) {
    const mine = ++attempt;
    pending = false;
    submitted = true;
    e.preventDefault();
    const f = e.currentTarget as HTMLFormElement;
    if (!f.checkValidity()) {
      oninvalid?.(f);
      // Let the field attach its error before focus exposes the accessible description.
      await tick();
      if (mine !== attempt) return;
      // a fieldset around an invalid control matches :invalid too, and comes first - skip it
      f.querySelector<HTMLElement>(":invalid:not(fieldset)")?.focus();
      return;
    }
    const data = new FormData(f);
    let value: unknown = formValues(data);
    if (schema) {
      pending = true;
      try {
        const r = await schema["~standard"].validate(value);
        if (mine !== attempt) return;
        if (r.issues) {
          errorMap.clear();
          for (const [k, v] of Object.entries(issuesToErrors(r.issues))) {
            errorMap.set(k, v);
          }
          oninvalid?.(f);
          // wait for the fields to mark themselves, then focus the first one that has a message
          await tick();
          if (mine !== attempt) return;
          f.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
          return;
        }
        errorMap.clear();
        value = r.value;
      } finally {
        if (mine === attempt) pending = false;
      }
    }
    onsubmit?.(data, e, value);
  }
</script>

<form
  bind:this={formEl}
  {...rest}
  {...appearance}
  class={["bless-form", submitted ? "bless-form--submitted" : "", className]
    .filter(Boolean)
    .join(" ")}
  novalidate
  onsubmit={onSubmit}
  onreset={onReset}
>
  {@render children?.({ submitted, errors, pending })}
</form>
