export interface AccordionContext {
  get name(): string | undefined;
}

export const accordionKey = Symbol("bless-accordion");
