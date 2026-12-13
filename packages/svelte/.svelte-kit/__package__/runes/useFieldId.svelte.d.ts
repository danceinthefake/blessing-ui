/** BlessField: hand the label's `for` id and the error/description wiring to the control inside */
export declare function provideField(id: string, invalid: () => boolean, describedby: () => string | undefined): void;
/**
 * Controls: `id` prop -> id of the enclosing BlessField (first control only) -> generated id.
 */
export declare function useFieldId(getId: () => string | undefined, generatedId?: string): () => string;
/** Controls: the enclosing BlessField's validity and description ids (inert outside a field). */
export declare function useFieldState(): {
    inField: boolean;
    labelledby: string | undefined;
    readonly invalid: boolean;
    readonly describedby: string | undefined;
};
/** Label wrappers (FloatLabel): the id their `for` points at. */
export declare function useLabelFor(explicit?: string, generatedId?: string): string;
/** aria-describedby from any number of ids */
export declare const joinIds: (...ids: (string | false | undefined | null)[]) => string | undefined;
