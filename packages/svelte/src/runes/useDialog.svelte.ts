import type { Component } from "svelte";

export interface BlessDialogOptions<P extends Record<string, unknown> = Record<string, unknown>> {
  title?: string;
  /** rendered inside the modal body; receives `props` plus a `close(result)` prop */
  component?: Component<P & { close: (result?: unknown) => void }>;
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

const state = $state<{ items: BlessDialogEntry[] }>({ items: [] });
let seq = 0;

/** Programmatic modals; mount <BlessDialogHost /> once. `open()` resolves with whatever `close(result)` gets. */
export function useDialog() {
  function open<R = unknown, P extends Record<string, unknown> = Record<string, unknown>>(
    opts: BlessDialogOptions<P>,
  ): Promise<R | undefined> {
    return new Promise((resolve) => {
      const entry: BlessDialogEntry = {
        title: opts.title,
        component: opts.component as Component<Record<string, unknown>> | undefined,
        props: opts.props,
        text: opts.text,
        size: opts.size,
        dismissible: opts.dismissible,
        id: ++seq,
        open: true,
        resolve: resolve as (r: unknown) => void,
      };
      state.items.push(entry);
    });
  }

  function close(id: number, result?: unknown) {
    const i = state.items.findIndex((e) => e.id === id);
    if (i < 0) return;
    const [e] = state.items.splice(i, 1);
    e!.resolve(result);
  }

  function clear() {
    while (state.items.length) {
      const e = state.items.pop();
      e?.resolve(undefined);
    }
  }

  return {
    open,
    close,
    clear,
    get items() {
      return state.items;
    },
  };
}

export const dialogState = state;
