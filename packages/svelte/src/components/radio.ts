export interface RadioGroupContext {
  get name(): string;
  get disabled(): boolean | undefined;
  get invalid(): boolean | undefined;
  get value(): string | number | undefined;
  select: (v: string | number) => void;
}

export const radioKey = Symbol("bless-radio");
