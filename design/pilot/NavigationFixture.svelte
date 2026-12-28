<script lang="ts">
  import "../../packages/core/tokens.css";
  import { expressions, type Expression } from "./expression.ts";
  import { provideExpression } from "./context.ts";
  import BlessActionSheet from "../../packages/svelte/src/components/BlessActionSheet.svelte";
  import BlessBottomTabs from "../../packages/svelte/src/components/BlessBottomTabs.svelte";
  import BlessBreadcrumb from "../../packages/svelte/src/components/BlessBreadcrumb.svelte";
  import BlessContextMenu from "../../packages/svelte/src/components/BlessContextMenu.svelte";
  import BlessDropdownMenu from "../../packages/svelte/src/components/BlessDropdownMenu.svelte";
  import BlessMenubar from "../../packages/svelte/src/components/BlessMenubar.svelte";
  import BlessNavigationMenu from "../../packages/svelte/src/components/BlessNavigationMenu.svelte";
  import BlessPageNav from "../../packages/svelte/src/components/BlessPageNav.svelte";
  import BlessSidebarNav from "../../packages/svelte/src/components/BlessSidebarNav.svelte";

  let expression = $state<Expression>("continuity");
  provideExpression(() => ({ expression }));
  let open = $state(false);
  const chapters = [3, 4, 5].map((n) => ({ label: `Chapter ${n}`, href: `#chapter-${n}` }));
  const actions = [
    { label: "Compare", value: "compare" },
    { label: "Preview", value: "preview" },
  ];
</script>

<h1>Chapter navigation</h1>
<label>
  Expression
  <select bind:value={expression}>
    {#each expressions as name}<option>{name}</option>{/each}
  </select>
</label>
<BlessBreadcrumb items={[{ label: "Book", href: "#book" }, chapters[1]]} />
<BlessSidebarNav label="Contents" items={chapters} active="#chapter-4" />
<BlessPageNav prev={chapters[0]} next={chapters[2]} />
<BlessNavigationMenu label="Jump to" items={[{ label: "Chapters", items: chapters }]} />
<BlessMenubar label="Editing">
  {#each ["Draft", "Review"] as name, i}
    <BlessDropdownMenu items={[actions[i]]}>
      {#snippet trigger()}<button>{name}</button>{/snippet}
    </BlessDropdownMenu>
  {/each}
</BlessMenubar>
<BlessContextMenu items={actions}>
  {#snippet trigger()}<button>Revision 4</button>{/snippet}
</BlessContextMenu>
<button onclick={() => (open = true)}>More actions</button>
<BlessActionSheet title="Revision actions" {actions} bind:open />
<BlessBottomTabs
  inline
  items={[
    { label: "Copy", value: "copy" },
    { label: "History", value: "history" },
  ]}
  value="copy"
/>

<style>
  :global(body) {
    background: var(--bless-color-bg);
    color: var(--bless-color-text);
    font-family: var(--bless-font-sans);
  }
  :global(main) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bless-space-4);
    padding: var(--bless-space-4);
  }
</style>
