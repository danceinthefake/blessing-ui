import { getContext, setContext } from "svelte";
const key = Symbol("bless-field");
let fallbackSeq = 0;
/** BlessField: hand the label's `for` id and the error/description wiring to the control inside */
export function provideField(id, invalid, describedby) {
    setContext(key, { id, claimed: false, invalid, describedby });
}
/**
 * Controls: `id` prop -> id of the enclosing BlessField (first control only) -> generated id.
 */
export function useFieldId(getId, generatedId) {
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
export function useLabelFor(explicit, generatedId) {
    const outer = readFieldContext();
    const uid = generatedId ?? `bless-f-${++fallbackSeq}`;
    const id = explicit ?? outer?.id ?? uid;
    if (!outer) {
        setContext(key, {
            id,
            claimed: false,
            invalid: () => false,
            describedby: () => undefined,
        });
    }
    return id;
}
/** aria-describedby from any number of ids */
export const joinIds = (...ids) => ids.filter(Boolean).join(" ") || undefined;
function readFieldContext() {
    try {
        return getContext(key);
    }
    catch {
        return undefined;
    }
}
