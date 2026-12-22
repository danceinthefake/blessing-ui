import { getContext, setContext } from "svelte";

export const blessExpressions = ["continuity", "composition", "dialogue", "narration"] as const;
export type BlessExpression = (typeof blessExpressions)[number];

export interface BlessExpressionOptions {
  /** Omit to inherit the nearest section or application Expression. */
  expression?: BlessExpression;
  /** Controls the Expression cue. System reduced motion takes priority. */
  expressionMotion?: boolean;
}

export type BlessExpressionScope = Readonly<Required<BlessExpressionOptions>>;
type Source = BlessExpressionOptions | (() => BlessExpressionOptions);
type Reader = () => BlessExpressionScope;

const key = Symbol("bless-expression");
export const defaults: BlessExpressionScope = Object.freeze({
  expression: "continuity",
  expressionMotion: true,
});

/** Call during application or section initialization. Pass a getter for reactive choices. */
export function provideExpression(options: Source): Reader {
  const read = useExpression(options);
  setContext(key, read);
  return read;
}

/** Read inside a derived value or markup. A local override never changes child defaults. */
export function useExpression(options: Source = {}): Reader {
  const parent = getContext<Reader | undefined>(key);
  return () =>
    resolveScope(parent?.() ?? defaults, typeof options === "function" ? options() : options);
}

export function resolveScope(
  parent: BlessExpressionScope,
  local: BlessExpressionOptions,
): BlessExpressionScope {
  return {
    expression: local.expression ?? parent.expression,
    expressionMotion: local.expressionMotion ?? parent.expressionMotion,
  };
}

export function expressionAttributes(scope: BlessExpressionScope) {
  return {
    "data-bless-expression": scope.expression,
    "data-expression-motion": scope.expressionMotion ? "on" : "off",
  } as const;
}

/** Bind the treatment to an existing root without creating a new context boundary. */
export function useExpressionFrame(
  frame: "panel" | "control" | "text" | "layout" | "mark",
  options: Source,
) {
  const read = useExpression(options);
  const attributes = $derived({
    ...expressionAttributes(read()),
    "data-bless-frame": frame,
  });
  return () => attributes;
}
