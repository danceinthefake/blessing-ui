# Moving from 0.16.0 to the next Svelte release

If your app uses the published 0.16.0 package, keep the existing imports and examples. The [English playground](https://ui.blessing.id/guide/expressions) and [Indonesian playground](https://ui.blessing.id/id/guide/expressions) preview the next API. The example below needs a build with Expression support. Before you upgrade, read the [changelog](CHANGELOG.md).

## Keep the same chapter open

Existing Svelte 5 components work without a provider. With the new build, the default is Continuity with Expression motion enabled. Palette and mood are separate. If you store a theme preference, keep it and store any Expression choice independently.

A reader can mark a chapter read, change the presentation and still undo. Let Svelte keep the component mounted. At the application root, call `provideExpression` during initialization to set a default for descendants. In a child section, read the parent before providing section configuration. Pass a getter for a choice that can change. This [complete example](e2e/consumer-svelte/Chapter.svelte) is type-checked against the packed library.

```svelte
<script lang="ts">
  import {
    BlessButton,
    BlessCard,
    provideExpression,
    useExpression,
    type BlessExpressionOptions,
  } from "blessing-ui";

  const application = useExpression();
  let section = $state<BlessExpressionOptions>({ expression: "composition" });
  const chapter = provideExpression(() => section);
  let read = $state(false);
</script>

<BlessCard>
  <h2>The last train</h2>
  <p role="status">{read ? "Read" : "Unread"}</p>
  <BlessButton expression="dialogue" onclick={() => (read = !read)}>
    {read ? "Undo" : "Mark as read"}
  </BlessButton>
</BlessCard>

<p>Application {application().expression}, chapter {chapter().expression}</p>
<button type="button" onclick={() => (section = {})}>Follow application</button>
```

The chapter starts in Composition. Choose **Follow application** and the card inherits the application choice. The button stays in Dialogue. Its prop affects only the button. Remove that prop for the button to follow the chapter too. Call the reader returned by `useExpression()` in markup or a derived value so it updates.

Set `expressionMotion: false` on a provider to suppress its Expression cues, or pass `expressionMotion={false}` to a component. Omit the value to inherit it. A child can explicitly opt back in. System reduced motion still suppresses the cues. Loading and read status must remain understandable without movement.

## Bring existing work forward

- **Styles.** Components import the styles they need. If your own markup uses the stagger, chart or voice helpers, import `blessing-ui/tokens.css` once in your entry point. The full `blessing-ui/style.css` entry already includes them.
- **Layouts.** Inspect fixed-height rows with choices, removable chips, dismiss buttons, trees or code tabs. Use `--bless-target-min` for nearby custom controls. Allow space for 44 px targets on touch devices. Try a narrow forecast and a long timesheet task in the actual column.
- **Copied blocks.** Updating the package leaves your local files in place. Use the CLI to copy the new block into a temporary project. Compare the result with your copy. Apply the changes you need. Keep your data, translations and handlers. Keep the package and the CLI on the same release.

## Check the upgrade

Mark the chapter read. Choose **Follow application**. Press Shift+Tab to return to **Undo**. Make sure that the chapter still shows **Read**. Press Enter. Make sure that the status changes to **Unread**. Repeat with `expressionMotion: false`, system reduced motion and your saved theme.

To roll back, remove the new provider imports and props. Restore the previous block files from version control. Restore the previous dependency and lockfile together.
