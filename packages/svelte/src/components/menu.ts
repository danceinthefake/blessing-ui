export type { BlessMenuItem } from "@blessing-ui/core/helpers/menu";

export interface MenubarContext {
  register: (id: string, open: () => void, close: () => void) => void;
  unregister: (id: string) => void;
  active: { value: string | null };
  focusNext: (id: string, dir: 1 | -1) => void;
}

export const menubarKey = Symbol("bless-menubar");
