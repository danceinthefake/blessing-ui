<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessQueryField, BlessQueryGroup } from "@blessing-ui/core/helpers/query";

  export type { BlessQueryField, BlessQueryGroup };

  export interface QueryBuilderContext {
    fields: BlessQueryField[];
    text: Record<string, string>;
    maxDepth: number;
    disabled?: boolean;
  }

  export const queryBuilderKey = Symbol("bless-query-builder");

  export interface BlessQueryBuilderLabels {
    group: string;
    match: string;
    all: string;
    any: string;
    field: string;
    op: string;
    value: string;
    addRule: string;
    addGroup: string;
    remove: string;
    removeGroup: string;
    eq: string;
    neq: string;
    contains: string;
    starts: string;
    lt: string;
    lte: string;
    gt: string;
    gte: string;
    empty: string;
    notEmpty: string;
    before: string;
    onOrBefore: string;
    after: string;
    onOrAfter: string;
  }

  export interface BlessQueryBuilderProps extends BlessExpressionOptions {
    fields: BlessQueryField[];
    maxDepth?: number;
    disabled?: boolean;
    value?: BlessQueryGroup;
    labels?: Partial<BlessQueryBuilderLabels>;
    onchange?: (value: BlessQueryGroup) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { setContext } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import QueryGroupView from "./BlessQueryGroup.svelte";
  import "@blessing-ui/core/styles/components/BlessQueryBuilder.css";

  let {
    expression,
    expressionMotion,
    fields,
    maxDepth = 2,
    disabled = false,
    value = $bindable<BlessQueryGroup>({ match: "all", rules: [] }),
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessQueryBuilderProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessQueryBuilder");
  const text = $derived<Record<string, string>>({
    group: "Rules",
    match: "Match",
    all: "All of these rules",
    any: "Any of these rules",
    field: "Field",
    op: "Operator",
    value: "Value",
    addRule: "Add rule",
    addGroup: "Add group",
    remove: "Remove rule",
    removeGroup: "Remove group",
    eq: "is",
    neq: "is not",
    contains: "contains",
    starts: "starts with",
    lt: "is less than",
    lte: "is at most",
    gt: "is more than",
    gte: "is at least",
    empty: "is empty",
    notEmpty: "is not empty",
    before: "is before",
    onOrBefore: "is on or before",
    after: "is after",
    onOrAfter: "is on or after",
    ...(pack() as Record<string, string>),
    ...labels,
  });

  const ctx: QueryBuilderContext = {
    get fields() {
      return fields;
    },
    get text() {
      return text;
    },
    get maxDepth() {
      return maxDepth;
    },
    get disabled() {
      return disabled;
    },
  };
  setContext(queryBuilderKey, ctx);
</script>

<div class={["bless-query", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <QueryGroupView bind:group={value} depth={1} onchange={() => onchange?.(value)} />
</div>
