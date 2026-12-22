<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessCodeFile } from "./BlessCodeBlock.svelte";

  export type BlessPackageManager = "pnpm" | "npm" | "yarn" | "bun";

  /** The command of each package manager to add packages, run a script, or run a package once. */
  export function managerCommand(
    pm: BlessPackageManager,
    kind: "install" | "run" | "exec",
    what: string,
    dev = false,
  ): string {
    if (kind === "install") {
      const add = { pnpm: "pnpm add", npm: "npm install", yarn: "yarn add", bun: "bun add" }[pm];
      return `${add}${dev ? " -D" : ""} ${what}`;
    }
    if (kind === "run")
      return `${{ pnpm: "pnpm", npm: "npm run", yarn: "yarn", bun: "bun run" }[pm]} ${what}`;
    return `${{ pnpm: "pnpm dlx", npm: "npx", yarn: "yarn dlx", bun: "bunx" }[pm]} ${what}`;
  }

  const chosen: Record<string, string> = {};

  export interface BlessCodeTabsProps extends BlessExpressionOptions {
    /** packages to add, for example `blessing-ui marked` */
    install?: string;
    /** add them as dev dependencies */
    dev?: boolean;
    /** a script of package.json to run, for example `dev` */
    run?: string;
    /** a package to run once, for example `nuxi init app` */
    exec?: string;
    /** your own tabs in place of the package managers */
    tabs?: BlessCodeFile[];
    managers?: BlessPackageManager[];
    /** tabs with the same group keep the same choice on the page and on the next visit */
    group?: string;
    label?: string;
    active?: number;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { readStore, writeStore } from "@blessing-ui/core/utils/storage";
  import BlessCodeBlock from "./BlessCodeBlock.svelte";

  let {
    expression,
    expressionMotion,
    install,
    dev = false,
    run,
    exec,
    tabs,
    managers = ["pnpm", "npm", "yarn", "bun"],
    group = "package-manager",
    label = "Command",
    active = $bindable(0),
    class: className = "bless-codetabs",
    ...rest
  }: BlessCodeTabsProps = $props();

  const files = $derived.by((): BlessCodeFile[] => {
    if (tabs?.length) return tabs;
    const [kind, what] = install
      ? (["install", install] as const)
      : run
        ? (["run", run] as const)
        : (["exec", exec ?? ""] as const);
    return managers.map((pm) => ({
      name: pm,
      code: managerCommand(pm, kind, what, dev),
      lang: "sh",
    }));
  });

  const key = $derived(`bless-codetabs:${group}`);

  $effect(() => {
    if (chosen[group] === undefined) {
      const saved = readStore(key);
      if (saved) chosen[group] = saved;
    }
  });

  $effect(() => {
    const name = chosen[group];
    if (name === undefined) return;
    active = Math.max(
      0,
      files.findIndex((f) => f.name === name),
    );
  });

  // Only a tab change records a choice. The first render does not, so nothing is saved until a person picks.
  let shownTab: number | undefined;
  $effect(() => {
    const a = active;
    if (shownTab === undefined || a === shownTab) {
      shownTab = a;
      return;
    }
    shownTab = a;
    const name = files[a]?.name;
    if (name !== undefined) chosen[group] = name;
  });

  $effect(() => {
    const v = chosen[group];
    if (v !== undefined) writeStore(key, v);
  });
</script>

<BlessCodeBlock
  bind:active
  class={className}
  {files}
  {label}
  {...rest}
  {expression}
  {expressionMotion}
/>
