# Phase 13.3 · Hand off a revision

The train leaves at six. In draft 5, the writer has added one word, *last*. Rani should receive revision 4. Can the writer check which sentence Rani will see, reconsider the recipient and leave with a dependable record of the handoff?

[Google Drive](https://support.google.com/drive/answer/2494822?hl=en) pairs a recipient with an access decision. [Word](https://support.microsoft.com/en-us/word/share-a-file) distinguishes sending a copy from sharing a live file. The [studio](pilot/README.md#hand-off-a-revision) uses a fixed copy. The receipt belongs to this simulation and expires on reload.

## What should happen

| Question and thread | Lead and reason | How the other principles help |
| --- | --- | --- |
| Which words leave my desk? Consumer becoming creator | Manuscript shows the actual sentence in preview and both versions in history. | Threshold separates inspection from sending. Exchange brings the writer back to the same control. |
| Who gets the copy? Belonging and voice | Threshold separates highlighting Rani from choosing her. | Manuscript keeps the revision and editor together. Exchange names the recipient again at confirmation. |
| Can I still change my mind? Possibility and commitment | Threshold starts on Cancel and keeps Send in the review pane. | Manuscript identifies the private draft. Exchange returns focus to the action on cancellation. |
| What did the editor receive? Possibility and commitment | Exchange leads with one receipt and distinguishes delivery from approval. | Manuscript keeps the sent revision available. Threshold closes the send path until reset. |

The same distinction matters in [Payroll](review.md). A manager can receive a request for nine hours before approving it. Delivery ends the sender’s task. The next decision belongs to someone else.

## Follow the copy through four Expressions

Open [Handoff in the studio](http://127.0.0.1:4290/). Choose Rani and look for the word *last* in **Version history**. Close the drawer and read **Preview copy**. The editor will see “The train left at six.”

| Expression | What changes in the working example | What the keyboard check established |
| --- | --- | --- |
| Continuity | Rounded tabs and a cue following the open panel keep the review in place. | Escape returned to the opening control. |
| Composition | A short corner and a rule separate the title and copy. | Moving along the menu left the recipient unchanged until Enter. |
| Dialogue | A reply corner and an accent heading identify the response. | Cancel had focus first. Returning to review kept the selected editor. |
| Narration | The reading face and a limited line length keep the sentence together. | Sending moved focus to the receipt. The copy remained available to inspect. |

All four treatments keep the same actions and outcomes. The preview can use Dialogue inside a Composition section. Its **Back to review** button still inherits Composition. Changing the Expression while the menu is open preserves its highlighted item. Switching off the preview cue or enabling system reduced motion leaves the full text visible.

## What the first pass missed

- **Choosing an editor.** Up Arrow opened on Maya because two focus requests competed. The menu now makes one request when it opens. Up Arrow starts at Rani, Down Arrow at Maya. Shift+Tab closes the menu and returns to its trigger. Tab moves on to Preview.
- **Checking access.** Leaving the sharing explanation used to leave it over the next control. A click popover now closes when focus moves outside both the trigger and the panel. The writer can still use Escape.
- **Making the decision.** At 260 px, Cancel split inside a word. The footer now allows whole buttons to move to another line. Both languages kept the button labels intact in the tested layouts.
- **Reading the result.** The old view printed the same receipt twice. One receipt now names the editor, quotes the sent sentence and keeps approval pending. Review stays available, with the recipient fixed and Send removed. Reset starts a new simulation with Maya.

## Proof and limits

Run `node design/pilot/navigation.mjs`. The [browser exercise](pilot/navigation.mjs) covers the [handoff](pilot/Handoff.svelte) and a separate [navigation fixture](pilot/NavigationFixture.svelte). Together they exercise all 16 components in [batch 3](migration.md#batch-3--hand-off-a-revision). The fixture checks the current chapter, link order, menu changes, keyboard context menu, action sheet cancellation and inline bottom tabs.

- Chromium and axe passed 24 review layouts at 260, 460 and 1280 px, across four Expressions with English in light mode and Indonesian in dark mode. At 260 px the eight combinations also passed confirmation, cancellation, delivery and reset. The touch checks measured at least 44 × 44 CSS px for the tested tabs, menu items and buttons in all four Expressions.
- The preview produced four distinct motion cues. Keyboard focus inside a tab panel left the tab cue off. Forced colors preserved an underline on the selected tab.
- During selection, fading both the label and its background briefly reduced tab contrast to 1.11:1. The [Block exercise](pilot/blocks.mjs) exposed the same problem on a toggle at 4.44:1. Both controls now change those colors together immediately. The Block exercise passed on rerun.

The blessing-agent contrast check sampled 15 foreground and background pairs in each of 72 combinations of Expression, palette and mood. All 75 distinct rendered pairs passed the applicable threshold.

| Sample | Lowest contrast | Threshold |
| --- | ---: | ---: |
| Selected tab and send actions, Megumi | 4.51:1 | 4.5:1 |
| Dialogue heading, Izumi in Golden Hour | 4.55:1 | 4.5:1 |
| Inactive tab | 6.74:1 | 4.5:1 |
| Tab and menu focus outlines | 5.28:1 | 3:1 |
| Cancel focus outline | 3.72:1 | 3:1 |

The token checks passed on eight changed stylesheets. The final interaction recording reported zero faults. Of ten layout captures, six passed automatically. The menu, access popover, history drawer and preview each covered part of the underlying page at 260 px. Inspection confirmed that the active controls remained visible and dismissal restored the page. The preview also repeated the heading behind it. Keep the recipient and revision in the dialog title so someone reading the dialog alone knows whose copy is open.

**Judgment.** Keep the review and receipt separate. The writer can change the audience right up to confirmation. Afterward the receipt gives a stable answer to “Which sentence did Rani get?” without offering another send.

This is a local simulation. No copy leaves the browser. Before closing the human review, ask someone to identify the private word and who still needs to approve the revision. Check the focus announcement with a screen reader. Spoken output, physical touch devices and other browser engines remain unverified.

In [Records](records.md), a reviewer faces the next question. Which shift accounts for the extra hour, and who can explain it?
