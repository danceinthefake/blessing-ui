import type { Component } from "svelte";
export interface BlessDialogOptions<P extends Record<string, unknown> = Record<string, unknown>> {
    title?: string;
    /** rendered inside the modal body; receives `props` plus a `close(result)` prop */
    component?: Component<P & {
        close: (result?: unknown) => void;
    }>;
    props?: P;
    /** plain text body when no component */
    text?: string;
    size?: "sm" | "md" | "lg" | "full";
    dismissible?: boolean;
}
export interface BlessDialogEntry {
    id: number;
    title?: string;
    component?: Component<Record<string, unknown>>;
    props?: Record<string, unknown>;
    text?: string;
    size?: "sm" | "md" | "lg" | "full";
    dismissible?: boolean;
    open: boolean;
    resolve: (result: unknown) => void;
}
/** Programmatic modals; mount <BlessDialogHost /> once. `open()` resolves with whatever `close(result)` gets. */
export declare function useDialog(): {
    open: <R = unknown, P extends Record<string, unknown> = Record<string, unknown>>(opts: BlessDialogOptions<P>) => Promise<R | undefined>;
    close: (id: number, result?: unknown) => void;
    clear: () => void;
    readonly items: BlessDialogEntry[];
};
export declare const dialogState: {
    items: BlessDialogEntry[];
};
