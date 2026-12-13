export type BlessMenuItem =
  | {
      type?: "item";
      label: string;
      value?: string;
      icon?: string;
      shortcut?: string;
      disabled?: boolean;
      href?: string;
      danger?: boolean;
    }
  | { type: "checkbox"; label: string; value: string; checked?: boolean; disabled?: boolean }
  | { type: "radio"; label: string; value: string; group: string; disabled?: boolean }
  | { type: "separator" }
  | { type: "label"; label: string }
  | { type: "sub"; label: string; items: BlessMenuItem[]; disabled?: boolean };
