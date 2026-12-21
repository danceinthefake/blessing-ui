import { getContext, setContext } from "svelte";
import {
  defaults,
  resolveScope,
  type ExpressionOptions,
  type ExpressionScope,
} from "./expression.ts";

const key = Symbol("bless-expression");
type ReadScope = () => Readonly<ExpressionScope>;

// Only application and section providers publish a value to descendants.
export function provideExpression(options: () => ExpressionOptions): ReadScope {
  const read = useExpression(options);
  setContext(key, read);
  return read;
}

// A component override belongs to the component alone.
export function useExpression(options: () => ExpressionOptions): ReadScope {
  const parent = getContext<ReadScope | undefined>(key);
  return () => resolveScope(parent?.() ?? defaults, options());
}

export function expressionAttributes(scope: Readonly<ExpressionScope>) {
  return {
    "data-bless-expression": scope.expression,
    "data-expression-motion": scope.expressionMotion ? "on" : "off",
  };
}
