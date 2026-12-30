<div class="expression-guide">

# Expressions

Mark the chapter as read. Change its Expression, then undo.

**Preview.** These settings are unavailable in blessing-ui 0.16.0.

<ExpressionLab lang="en" />

## Follow the choice

Set the section to Composition, then give just the button Dialogue.

The application follows **Appearance**. The chapter inherits that choice unless you set a section Expression. The button inherits from the chapter. Choose **Inherit** to remove an override. The address remembers your overrides. Reset clears them and keeps your place in the chapter.

- **Continuity** follows the action with a moving point. This is the default.
- **Composition** draws two edges around the result.
- **Dialogue** marks one side, then answers on the other.
- **Narration** traces a line under the words.

Change the palette or mood in Appearance. The same Expression still applies.

## Configure a section

In the preview API, call `provideExpression` during Svelte component initialization at the application or section boundary. Pass a getter for reactive settings. Read the result with `useExpression()` and call the returned function in markup or a derived value. A component's `expression` prop changes only that component.

Set section motion to **Off**, then set button motion to **On** and focus the button. The `expressionMotion` option inherits independently. Omit either option to follow the parent. System reduced motion always wins. The result appears immediately in every case.

Try the [published Button](/components/button) without these settings.

[Explore motion settings](/guide/motion)

</div>
