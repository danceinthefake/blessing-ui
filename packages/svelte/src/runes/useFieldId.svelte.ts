import { getContext, setContext } from "svelte";

type FieldSlot = {
  id: string;
  claimed: boolean;
  invalid: () => boolean;
  describedby: () => string | undefined;
};

const key = Symbol("bless-field");
let fallbackSeq = 0;

/** BlessField: hand the label's `for` id and the error/description wiring to the control inside */
export function provideField(
  id: string,
  invalid: () => boolean,
  describedby: () => string | undefined,
) {
  setContext<FieldSlot>(key, { id, claimed: false, invalid, describedby });
}

/**
 * Controls: `id` prop -> id of the enclosing BlessField (first control only) -> generated id.
 */
export function useFieldId(getId: () => string | undefined, generatedId?: string) {
  const uid = generatedId ?? `bless-f-${++fallbackSeq}`;
  const field = readFieldContext();
  const mine = field && !field.claimed ? ((field.claimed = true), field.id) : undefined;
  return () => getId() ?? mine ?? uid;
}

/** Controls: the enclosing BlessField's validity and description ids (inert outside a field). */
export function useFieldState() {
  const field = readFieldContext();
  return {
    inField: !!field,
    labelledby: field ? `${field.id}-label` : undefined,
    get invalid() {
      return field ? field.invalid() : false;
    },
    get describedby() {
      return field ? field.describedby() : undefined;
    },
  };
}

/** Label wrappers (FloatLabel): the id their `for` points at. */
export function useLabelFor(explicit?: string, generatedId?: string) {
  const outer = readFieldContext();
  const uid = generatedId ?? `bless-f-${++fallbackSeq}`;
  const id = explicit ?? outer?.id ?? uid;
  if (!outer) {
    setContext<FieldSlot>(key, {
      id,
      claimed: false,
      invalid: () => false,
      describedby: () => undefined,
    });
  }
  return id;
}

/** aria-describedby from any number of ids */
export const joinIds = (...ids: (string | false | undefined | null)[]) =>
  ids.filter(Boolean).join(" ") || undefined;

function readFieldContext(): FieldSlot | undefined {
  try {
    return getContext<FieldSlot | undefined>(key);
  } catch {
    return undefined;
  }
}
