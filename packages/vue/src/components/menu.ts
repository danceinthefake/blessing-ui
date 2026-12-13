import type { InjectionKey } from "vue";
export type { BlessMenuItem } from "@blessing-ui/core/helpers/menu";

export const menubarKey: InjectionKey<{
  register: (id: string, open: () => void, close: () => void) => void;
  unregister: (id: string) => void;
  /** currently open menu id */
  active: { value: string | null };
  focusNext: (id: string, dir: 1 | -1) => void;
}> = Symbol("bless-menubar");
