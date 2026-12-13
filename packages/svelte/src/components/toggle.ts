export interface ToggleGroupContext {
  has: (v: string | number) => boolean;
  toggle: (v: string | number) => void;
  get disabled(): boolean | undefined;
}

export const toggleGroupKey = Symbol("bless-toggle-group");
