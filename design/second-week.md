# Phase 17 · A different week for Bayu

On Friday, Rina stayed late to hand over the keys. Bayu finds the extra hour. A minute later he sees Friday in a different layout. He already knows where to look.

Give him a fresh week. This time he needs to find an early start on Tuesday and a shift that ended early on Thursday. The total is still 22 hours. Can he connect each change to Rina’s account?

## Design review

**Comparison and self-worth.** A faster answer the second time could reward memory. Compare how the layouts help people explain the shifts. Keep individual speed out of the judgment. A writer rereading the same edit would face the same problem.

**Manuscript** leads for Bayu. Keep the day, hours and explanation together, including when the window narrows. **Threshold** limits a check to marking the reason as reviewed. **Exchange** confirms that approval is still pending. For the moderator, Threshold leads. Let them choose the opening layout and week independently. Show both assignments before they open either tab.

The four possible treatments keep the same facts. **Continuity** keeps the current day in focus through a resize. **Composition** groups each change with its evidence. **Dialogue** pairs Rina’s account with Bayu’s response. **Narration** follows the week from the first shift to the total. This exercise holds the table presentation fixed except for the existing A and B reason placements. It adds no Expression variants. The writer and payroll tasks continue to exercise all four.

## Run the comparison

Open [moderator setup](http://127.0.0.1:4291/session.html) and follow the [session guide](participant.md). Choose one row per person. Rotate through all four rows within the same language and panel limit. The links below use English at 360 px. Keep the actual window width constant across both tasks.

| Setup | First table | Second table |
| --- | --- | --- |
| [B first, 16 May](http://127.0.0.1:4291/session.html?first=b&week=16) | B, 16–22 May | A, 23–29 May |
| [A first, 16 May](http://127.0.0.1:4291/session.html?first=a&week=16) | A, 16–22 May | B, 23–29 May |
| [B first, 23 May](http://127.0.0.1:4291/session.html?first=b&week=23) | B, 23–29 May | A, 16–22 May |
| [A first, 23 May](http://127.0.0.1:4291/session.html?first=a&week=23) | A, 23–29 May | B, 16–22 May |

Open only the first task. Ask “What changed this week?” and “What did checking the boxes do?” Give the person time to explain. With permission, note the layout, week, actual width, first action, hours and reasons they describe, and who they think acts next. Keep observations private. Wait until after both tasks to discuss the answers.

| Week | What Bayu needs to discover |
| --- | --- |
| 16–22 May | Wednesday drops from seven hours to six because lunch counted as work. Friday rises from eight to nine because Rina handed over the keys late. Monday stays at seven. |
| 23–29 May | Tuesday rises from seven hours to eight because Rina started early for a delivery. Thursday drops from eight to seven because the shop closed early. Saturday stays at seven. |

Both weeks total 22 hours before and after correction. Marking the reasons still leaves Bayu’s approval pending. Pay stays unchanged.

**Use only the first table for unaided discovery.** Compare A and B on the same week across people. The second task tests whether someone can apply what they learned to different shifts. They may already expect two changes, and the wording and row positions differ between weeks. Ask how they found the reasons and which layout they would choose. A faster second attempt alone cannot settle that choice.

## What changed in rehearsal

Bayu checked Friday in A. When the window narrowed, Friday stayed checked, but keyboard focus dropped to the page body. A had hidden one copy of the checkbox and shown another. A now renders each reason once and returns focus to the same shift when it moves below the total or back into the table. B keeps the reason in place throughout.

The moderator page offered three equally prominent filled actions. We removed the numbering and slogan, used equal links for the tasks and put the date on each table link. The moderator can check the pair before sharing a tab. Existing participant links without a week still open 16–22 May. The [side-by-side design comparison](http://127.0.0.1:4291/#reconcile) still shows the same week twice by design.

**Judgment.** Keep B as the default for multiple corrections. Its reasons stay with their shifts at every width. Keep A available for comparison. The second week removes the exact repeat of Friday’s answer. Whether people understand either layout better remains open.

## Checks and limits

- Run `node design/home/check-session.mjs` after the [package build](participant.md#run-a-session). Chromium checked all four assignments, 24 table views across two weeks, two languages, three panel limits and both layouts, 16 delivery journeys and the handover download. All 66 axe scans passed. The [original comparison](home/check-reconcile.mjs) passed 36 more across three moods.
- An additional Chromium check kept focus and the marked reason through 80 resizes, including the 379 and 380 px window widths on either side of A’s switch. It covered normal display and forced colors with reduced motion. Missing and invalid weeks opened the original week.
- Blessing Agent 0.2.0 flagged seven layout findings at each sampled setup width before the revision. The setup and both table layouts passed at 320 and 1366 px afterward. The token checks passed. Sampled Daylight text contrast reached at least 5.23 to 1. Five setup controls and a sampled 144 × 44 px link passed the ergonomics check.
- The flow model reached all four opening assignments through eight transitions. Recorded states for setup, A and B had no reported faults. All five setup choices survived a reload. Participant checks stay in memory and clear on reload.

These are automated checks. No participant answers were collected. Screen reader use and other browsers remain open for this comparison.
