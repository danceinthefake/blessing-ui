<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessAuditAction = "created" | "updated" | "deleted" | "viewed";
  export interface BlessAuditEntry {
    id: string;
    who: string;
    /** when, as text */
    when: string;
    action: BlessAuditAction;
    /** the record, for example "Invoice INV-0042" */
    target: string;
    changes?: { field: string; from?: string; to?: string }[];
    /** where it came from, for example an IP address or "API" */
    source?: string;
  }

  export interface BlessAuditLogLabels extends Record<BlessAuditAction, string> {
    title: string;
    from: string;
    to: string;
    empty: string;
  }

  export interface BlessAuditLogProps extends BlessExpressionOptions {
    entries: BlessAuditEntry[];
    labels?: Partial<BlessAuditLogLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessAuditLog.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    entries,
    labels,
    class: className = "",
    ...rest
  }: BlessAuditLogProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAuditLog");
  const text = $derived<BlessAuditLogLabels>({
    title: "Audit log",
    created: "created",
    updated: "changed",
    deleted: "deleted",
    viewed: "viewed",
    from: "was",
    to: "now",
    empty: "empty",
    ...(pack() as Partial<BlessAuditLogLabels>),
    ...labels,
  });

  const MARK: Record<BlessAuditAction, string> = {
    created: "+",
    updated: "✎",
    deleted: "✕",
    viewed: "◉",
  };
</script>

<section
  class={["bless-audit", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-stagger bless-audit__list" role="list">
    {#each entries as e (e.id)}
      <li class={["bless-audit__entry", `is-${e.action}`].join(" ")}>
        <div class="bless-audit__box">
          <div class="bless-audit__head">
            <BlessAvatar name={e.who} alt="" size="xs" />
            <span class="bless-audit__line">
              <strong>{e.who}</strong>
              {" "}
              <span class="bless-audit__action">
                <span aria-hidden="true">{MARK[e.action]}</span>
                {text[e.action]}
              </span>
              {" "}
              <span class="bless-audit__target">{e.target}</span>
            </span>
            <span class="bless-audit__when">
              {e.when}{#if e.source}{" · "}{e.source}{/if}
            </span>
          </div>
          {#if e.changes?.length}
            <dl class="bless-audit__changes">
              {#each e.changes as c (c.field)}
                <div class="bless-audit__change">
                  <dt>{c.field}</dt>
                  <dd>
                    <del><span class="bless-sr">{text.from}</span> {c.from || text.empty}</del>
                    <span aria-hidden="true"> → </span>
                    <ins><span class="bless-sr">{text.to}</span> {c.to || text.empty}</ins>
                  </dd>
                </div>
              {/each}
            </dl>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
</section>
