<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { CheckMatrix } from "@blessing-ui/core/utils/checkMatrix";

  export type { CheckMatrix };

  export interface BlessRole {
    key: string;
    label: string;
    /** has every permission and cannot change, for example the owner */
    locked?: boolean;
  }

  export interface BlessPermission {
    key: string;
    label: string;
    /** the name of its group; a new name starts a group */
    group?: string;
  }

  export interface BlessPermissionMatrixLabels {
    title: string;
    permission: string;
    all: (role: string) => string;
    cell: (role: string, permission: string) => string;
    locked: string;
  }

  export interface BlessPermissionMatrixProps extends BlessExpressionOptions {
    roles: BlessRole[];
    permissions: BlessPermission[];
    /** the permissions of each role, by role key */
    value?: CheckMatrix;
    /** names the table */
    label?: string;
    labels?: Partial<BlessPermissionMatrixLabels>;
    class?: string;
    onchange?: (value: CheckMatrix) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/check-target.css";
  import { isOn, setCell } from "@blessing-ui/core/utils/checkMatrix";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPermissionMatrix.css";

  let {
    expression,
    expressionMotion,
    roles,
    permissions,
    value = $bindable<CheckMatrix>({}),
    label,
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessPermissionMatrixProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPermissionMatrix");
  const text = $derived<BlessPermissionMatrixLabels>({
    title: "Permissions",
    permission: "Permission",
    all: (r: string) => `All permissions for ${r}`,
    cell: (r: string, p: string) => `${r} can ${p}`,
    locked: "cannot change",
    ...(pack() as Partial<BlessPermissionMatrixLabels>),
    ...labels,
  });

  const keys = $derived(permissions.map((p) => p.key));

  function has(r: BlessRole, p: string) {
    return !!r.locked || isOn(value, r.key, p);
  }

  function roleState(r: BlessRole): boolean | "mixed" {
    const n = keys.filter((p) => has(r, p)).length;
    return n === 0 ? false : n === keys.length ? true : "mixed";
  }

  function setRole(r: BlessRole, on: boolean) {
    const next = keys.reduce((m, p) => setCell(m, r.key, p, on), value);
    value = next;
    onchange?.(next);
  }

  function toggle(r: BlessRole, p: string, e: Event) {
    const next = setCell(value, r.key, p, (e.target as HTMLInputElement).checked);
    value = next;
    onchange?.(next);
  }

  function startsGroup(i: number) {
    return !!permissions[i]!.group && permissions[i]!.group !== permissions[i - 1]?.group;
  }
</script>

<div class={["bless-perms", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <table class="bless-perms__table">
    <caption class="bless-sr">
      {label ?? text.title}
    </caption>
    <thead>
      <tr>
        <th scope="col" class="bless-perms__name">{text.permission}</th>
        {#each roles as r (r.key)}
          <th
            scope="col"
            class={["bless-perms__role", r.locked ? "is-locked" : ""].filter(Boolean).join(" ")}
          >
            <span>{r.label}</span>
            <label class="bless-check-target">
              <input
                type="checkbox"
                class="bless-perms__check"
                checked={roleState(r) === true}
                indeterminate={roleState(r) === "mixed"}
                disabled={r.locked}
                aria-label={text.all(r.label)}
                onchange={(e) => setRole(r, (e.target as HTMLInputElement).checked)}
              />
            </label>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each permissions as p, i (p.key)}
        {#if startsGroup(i)}
          <tr class="bless-perms__group">
            <th scope="colgroup" colspan={roles.length + 1}>{p.group}</th>
          </tr>
        {/if}
        <tr>
          <th scope="row" class="bless-perms__name">{p.label}</th>
          {#each roles as r (r.key)}
            <td
              class={["bless-perms__cell", r.locked ? "is-locked" : ""].filter(Boolean).join(" ")}
            >
              <label class="bless-check-target">
                <input
                  type="checkbox"
                  class="bless-perms__check"
                  checked={has(r, p.key)}
                  disabled={r.locked}
                  aria-label={r.locked
                    ? `${text.cell(r.label, p.label)}, ${text.locked}`
                    : text.cell(r.label, p.label)}
                  onchange={(e) => toggle(r, p.key, e)}
                />
              </label>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
