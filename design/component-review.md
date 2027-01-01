# Which control owns the decision?

When someone starts typing a mention, one field receives the text. A frame around both the field and its wrapper suggests a second step. When someone opens a history, choosing a revision and restoring it really are two different decisions. Those actions need room to stay separate.

This is a follow-up to the [component audit](component-audit.md). The [original inventory](component-inventory.html) keeps the task, leading principle and test for each name. Start from the **Review signal** filter. Of its 216 entries, 98 had nested cues, 157 had a target warning and 40 had both. Label was the remaining entry.

## M60 · Follow the visible subject

**Manuscript leads** because a change of appearance must keep the same field, canvas or file in view. Threshold puts the cue on the control that takes input. Exchange leaves a separate place for feedback, such as password strength or upload progress. This applies [one frame per decision](expressions.md#give-each-decision-one-frame) to the component itself.

I compared parent and child animation targets and their rectangles in the default demos at 320 and 1366 CSS px. A shared boundary prompted a check of the component source and the action inside it. The following groups account for all 98 entries. Names omit the Bless prefix.

| Relationship | Decision | Inventory entries |
| --- | --- | --- |
| One editing or viewing surface | Forward both settings to the textarea, input, canvas or file picker. Three wrappers matched their child exactly. PasswordInput also wrapped the meter, which reports a separate result. | Mention, PasswordInput, NodeGraph, Uploader |
| A hint attached to an action | Frame the open hint. Its closed wrapper covered the same rectangle as Export. | Coachmark |
| A group containing choices | Keep the choice reachable on its own. Verify each active item independently of the group when switching by keyboard. | Accordion, AccordionItem, ButtonGroup, ContactPicker, ContextChips, DataView, DateTimePicker, EventCalendar, Fieldset, FloorPlan, InputTags, Pagination, PickList, PickingList, PinPad, PlayQueue, PresetRange, PricingTable, QueryBuilder, RangeCalendar, Scheduler, SplitButton, Stepper, TabPanels, ToggleGroup, Toolbar |
| An action inside a larger task | Keep the subject visible while the action gains focus. Recheck the outcome after the action. A nested pair alone cannot establish completion. | Annotator, AppointmentCard, Assignment, AudioPlayer, AudioRecorder, Banner, BlockUI, CameraCapture, Card, ChatHistory, CountdownBanner, CouponInput, DocumentStatus, EmailComposer, Empty, Excerpt, FaqSearch, FloatLabel, Histogram, IconPicker, Item, KnowledgeArticle, Message, Mockup, NewsletterSignup, OrderSummary, Panel, ProfileCard, QuotaUsage, RecordHeader, SearchResults, ShortcutSheet, Testimonials, Thermostat, Timer, WorkOrderCard |
| Content, marks or separately rendered examples | Keep the information in place. A timestamp, badge or chart may carry another fact without offering another action. Inspect repeated marks and nested rows for distraction during reading. | ActivityFeed, BarChart, BottomTabs, BoxPlot, ColorPicker, Descriptions, EmailView, InfiniteCanvas, InfiniteScroll, LineChart, Link, List, ListItem, Marquee, MessageScroller, OeeGauge, ProductCard, PullToRefresh, ScatterChart, SearchResult, Section, ShortcutRecorder, SidebarNav, Splash, Stage, Table, Tabs, TreeTable, WaterfallChart |
| Conditional surface | The initial focus pass missed these pairs. Check the opened viewer or the enabled step action separately. | Gallery, WorkInstructions |

The same demos exposed a second source of movement. **57 roots** faded, blurred and translated on arrival while an Expression could already draw its own cue. Removing the root entrance left zero such overlaps in the repeat sweep of 446 demos at both widths. Opening a disclosure, reporting a validation error and adding a list item still have their own feedback. Label showed four distinct animation names even though the original static sample distinguished only three treatments.

### The documentation must show the same control

**Threshold leads** for the palette summary. The reader needs to see that it opens. Manuscript keeps the current palette name in the line. Exchange lets the browser turn the disclosure marker and report the expanded state. The preview reset suppressed that marker in both Chromium and Firefox.

The docs now [load the styles of each island and its imports](../apps/docs-kit/src/routes/%5B...slug%5D/+page.server.js) before hydration. The [shell](../apps/docs-kit/scripts/sync.mjs) keeps fonts and page rules. This prevents an old copy of the components from restoring removed animations or shrinking controls. Sparkline's example table now owns its layout. Its ten results include one draw, which both summaries now count.

### Repeat the checks

- [Expression tests](../packages/svelte/src/components/expression.test.ts) switch local settings without replacing the control and check the lifetime of the hint. The new wrapper test failed before the change. All 87 tests in that file passed after it.
- [Section checks](../e2e/sections.mjs) open and close the picker by keyboard. In forced colors the active mark stayed visible across both languages and widths. The native marker followed the closed and open states in Chromium and Firefox.
- The shared docs stylesheet dropped from 122,995 to 41,120 gzip bytes. This measures one file. Individual pages also request their island styles. Homepage screenshots matched at both widths with reduced motion.
- The packed consumer changed from 407,380 to 407,382 gzip bytes of JS and from 89,985 to 89,743 of CSS. The single Button stayed at 1,672 and 4,427 bytes respectively.
