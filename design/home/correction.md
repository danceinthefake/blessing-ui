# Experiment 9.10 · Did Bayu get my correction?

Rina stayed an extra hour on Friday. Her timesheet now shows nine hours for Friday and 23 for the week. She saves the correction and asks Bayu to approve it. No confirmation comes back. Should she send it again?

## Try both endings

Run `node design/home/serve.mjs` and open [Rina’s correction](http://127.0.0.1:4291/#correction). Choose a scenario, then **Save and submit**. Change Expression while Rina waits. Her hours, status and counts should stay in place.

| What happened | Rina’s next action | Saves | Submission attempts after recovery |
| --- | --- | ---: | ---: |
| Submission fails | Retry submission | 1 | 2 |
| Confirmation lost | Check delivery | 1 | 1 |

Choose **Review as Bayu**. Check the hours and Rina’s reason before approving or returning the correction. Choose **Start again as Rina** to try the other path. Restarting or reloading keeps the [selected scenario and Expressions](../revalidation.md#phase-264--the-missing-receipt) and clears the submission, note and decision. The [original review](http://127.0.0.1:4291/#timesheet) still starts with Bayu.

## Judgment

Use **Retry submission** only when the application knows delivery failed. If the receipt is missing, offer **Check delivery** first. In the second scenario Bayu already has the request. A generic retry could put the same work in his queue twice.

Exchange leads because what Rina hears back determines her next action. Manuscript keeps the corrected hours and reason visible across the handoff. Threshold separates receipt from approval. Even after Rina knows the request arrived, only Bayu can decide.

## Evidence and limits

Run `node design/home/check-correction.mjs`. Chromium completed 16 keyboard handoffs across two scenarios and two languages, pairing each of the four Expressions with one viewport width from 320 to 1280 px. All 32 axe scans passed. The accessibility tree exposed one polite status region. Changing Expression left its message untouched. The [later validation](expressions.md) added held submissions. [Experiment 9.14](accessibility.md) checked Orca’s speech output. Human listening trials remain open.

The preview simulates storage and delivery in memory. The missing receipt scenario always finds the original request. A production service still needs to handle an inconclusive lookup and prevent duplicate submissions across retries.
