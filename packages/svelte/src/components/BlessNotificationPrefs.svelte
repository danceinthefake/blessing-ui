<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { CheckMatrix } from "@blessing-ui/core/utils/checkMatrix";

  export type { CheckMatrix };

  export interface BlessNotifyEvent {
    key: string;
    label: string;
    description?: string;
  }

  export interface BlessNotifyChannel {
    key: string;
    label: string;
  }

  export interface BlessNotificationPrefsLabels {
    title: string;
    event: string;
    all: (channel: string) => string;
    cell: (event: string, channel: string) => string;
  }

  export interface BlessNotificationPrefsProps extends BlessExpressionOptions {
    events: BlessNotifyEvent[];
    channels: BlessNotifyChannel[];
    prefs?: CheckMatrix;
    label?: string;
    labels?: Partial<BlessNotificationPrefsLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { columnState, isOn, setCell, setColumn } from "@blessing-ui/core/utils/checkMatrix";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/check-target.css";
  import "@blessing-ui/core/styles/components/BlessNotificationPrefs.css";

  let {
    expression,
    expressionMotion,
    events,
    channels,
    prefs = $bindable<CheckMatrix>({}),
    label,
    labels,
    class: className = "",
    ...rest
  }: BlessNotificationPrefsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessNotificationPrefs");
  const text = $derived<BlessNotificationPrefsLabels>({
    title: "Notifications",
    event: "Event",
    all: (c: string) => `All by ${c}`,
    cell: (e: string, c: string) => `${e} by ${c}`,
    ...(pack() as Partial<BlessNotificationPrefsLabels>),
    ...labels,
  });

  const keys = $derived(events.map((e) => e.key));

  function mixedInd(node: HTMLInputElement, mixed: boolean) {
    node.indeterminate = mixed;
    return {
      update(v: boolean) {
        node.indeterminate = v;
      },
    };
  }
</script>

<div class={["bless-notify", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <table class="bless-notify__table">
    <caption class="bless-sr">{label ?? text.title}</caption>
    <thead>
      <tr>
        <th scope="col" class="bless-notify__event">{text.event}</th>
        {#each channels as c (c.key)}
          {@const col = columnState(prefs, keys, c.key)}
          <th scope="col" class="bless-notify__channel">
            <span>{c.label}</span>
            <label class="bless-check-target">
              <input
                type="checkbox"
                class="bless-notify__check"
                checked={col === true}
                use:mixedInd={col === "mixed"}
                aria-label={text.all(c.label)}
                onchange={(e) =>
                  (prefs = setColumn(
                    prefs,
                    keys,
                    c.key,
                    (e.currentTarget as HTMLInputElement).checked,
                  ))}
              />
            </label>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each events as e (e.key)}
        <tr>
          <th scope="row" class="bless-notify__event">
            <span class="bless-notify__label">{e.label}</span>
            {#if e.description}<span class="bless-notify__desc">{e.description}</span>{/if}
          </th>
          {#each channels as c (c.key)}
            <td class="bless-notify__cell">
              <label class="bless-check-target">
                <input
                  type="checkbox"
                  class="bless-notify__check"
                  checked={isOn(prefs, e.key, c.key)}
                  aria-label={text.cell(e.label, c.label)}
                  onchange={(ev) =>
                    (prefs = setCell(
                      prefs,
                      e.key,
                      c.key,
                      (ev.currentTarget as HTMLInputElement).checked,
                    ))}
                />
              </label>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
