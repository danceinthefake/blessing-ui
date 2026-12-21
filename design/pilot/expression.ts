export const expressions = ["continuity", "composition", "dialogue", "narration"] as const;

export type Expression = (typeof expressions)[number];

export interface ExpressionOptions {
  expression?: Expression;
  expressionMotion?: boolean;
}

export type ExpressionScope = Required<ExpressionOptions>;

export const defaults: Readonly<ExpressionScope> = Object.freeze({
  expression: "continuity",
  expressionMotion: true,
});

// Resolve one level at a time. Keep the system preference in CSS.
export function resolveScope(
  parent: Readonly<ExpressionScope>,
  local: ExpressionOptions,
): ExpressionScope {
  return {
    expression: local.expression ?? parent.expression,
    expressionMotion: local.expressionMotion ?? parent.expressionMotion,
  };
}
