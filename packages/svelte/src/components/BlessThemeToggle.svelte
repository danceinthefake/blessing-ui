<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessThemeToggleLabels {
    theme: string;
    light: string;
    system: string;
    dark: string;
    golden: string;
    darkTheme: string;
  }

  export interface BlessThemeToggleProps extends BlessExpressionOptions {
    /** a group of the moods (light/system/golden/dark) or a single light-dark button */
    mode?: "switch" | "group";
    /** the group name; wins over `labels.theme` */
    label?: string;
    labels?: Partial<BlessThemeToggleLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useTheme, type BlessTheme } from "../runes/useTheme.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import BlessToggle from "./BlessToggle.svelte";
  import BlessToggleGroup from "./BlessToggleGroup.svelte";
  import "@blessing-ui/core/styles/components/BlessThemeToggle.css";

  let {
    expression,
    expressionMotion,
    mode = "switch",
    label,
    labels,
    class: className = "",
    ...rest
  }: BlessThemeToggleProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessThemeToggle");
  const text = $derived<BlessThemeToggleLabels>({
    theme: "Theme",
    light: "Light",
    system: "System",
    dark: "Dark",
    golden: "Golden hour",
    darkTheme: "Dark theme",
    ...(pack() as Partial<BlessThemeToggleLabels>),
    ...labels,
  });

  const themeCtrl = useTheme();
  let mounted = $state(false);

  $effect(() => {
    mounted = true;
  });

  function onGroupChange(next: BlessTheme | BlessTheme[] | undefined) {
    const val = Array.isArray(next) ? next[0] : next;
    themeCtrl.set((val ?? "system") as BlessTheme);
  }
</script>

{#if mode === "group"}
  <BlessToggleGroup
    value={themeCtrl.theme}
    label={label ?? text.theme}
    class={className}
    onchange={onGroupChange}
    {...rest}
    {expression}
    {expressionMotion}
  >
    <BlessToggle value="light" size="sm" label={text.light}>
      <BlessIcon name="sun" size="sm" />
    </BlessToggle>
    <BlessToggle value="system" size="sm" label={text.system}>
      <BlessIcon name="system" size="sm" />
    </BlessToggle>
    <BlessToggle value="golden" size="sm" label={text.golden}>
      <BlessIcon name="sunset" size="sm" />
    </BlessToggle>
    <BlessToggle value="dark" size="sm" label={text.dark}>
      <BlessIcon name="moon" size="sm" />
    </BlessToggle>
  </BlessToggleGroup>
{:else}
  <button
    type="button"
    class={["bless-theme-toggle", className].filter(Boolean).join(" ")}
    aria-label={labels?.dark ?? text.darkTheme}
    aria-pressed={mounted ? themeCtrl.isDark : false}
    onclick={() => themeCtrl.toggle()}
    {...rest}
    {...expressionFrame()}
  >
    <BlessIcon name={mounted && themeCtrl.isDark ? "moon" : "sun"} size="sm" />
  </button>
{/if}
