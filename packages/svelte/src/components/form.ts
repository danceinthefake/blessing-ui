export interface BlessFormContext {
  get submitted(): boolean;
  resets: Set<() => void>;
  errors: Map<string, string>;
  clear: (name: string) => void;
}

export const blessFormKey = Symbol("bless-form");
