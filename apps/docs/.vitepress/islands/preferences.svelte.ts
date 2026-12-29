import { blessExpressions, type BlessExpression } from "blessing-ui";

// Each docs island is a Svelte root. They share the application choice only.
export const preferences = $state<{ expression: BlessExpression }>({
  expression: "continuity",
});

export function restoreExpression() {
  try {
    const saved = localStorage.getItem("bless-expression");
    preferences.expression = blessExpressions.find((name) => name === saved) ?? "continuity";
  } catch {
    // Storage can be disabled. The page still has a live preference.
  }
}

export function chooseExpression(name: BlessExpression) {
  preferences.expression = name;
  try {
    localStorage.setItem("bless-expression", name);
  } catch {}
}
