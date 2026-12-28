# Experiment 9.8 · One more page

A reader marks a passage as read, remembers a detail they missed and immediately changes their mind. Which motion helps them follow that reversal? Can an unfinished animation bring the old result back?

## Judgment

Keep **Continuity** for frequent changes to reading progress. Its marker has two stable positions and can reverse from any point between them. Give **Dialogue** enough time for both beats when an action has a distinct response. Test the other cues against the shape of the task.

| Expression | What to watch | Normal duration |
| --- | --- | ---: |
| Continuity | A marker moves between two positions on one track. | 140 ms |
| Composition | Two edges close around the updated result. | 240 ms |
| Dialogue | The question lifts, then the answer follows. | 120 + 120 ms |
| Narration | A stroke travels under the changed phrase. | 240 ms |

## Try the reversal

Run `node design/home/serve.mjs` and open [One more page](http://127.0.0.1:4291/#motion). The [playground](http://127.0.0.1:4291/#playground) also links to the study and shares its passage and animation preference.

1. Turn on **Slow preview**. Choose **Mark as read**, then **Mark as unread** while the marker is moving. Only the visual timing slows down.
2. Disable **Expression animation**. Set one sample to **On**. Only that sample should move. Choose **Inherit** to return it to the shared setting.
3. Enable reduced motion in the operating system. All cues should stop, even ones set to **On**.

Manuscript keeps the passage title in view. Threshold keeps the next action on the same button. Exchange leads during reversal. One shared status changes immediately, and the four visual examples follow that same result. Animation completion never changes reading state or focus.

## Proof and limits

Run `node design/home/check-motion.mjs`. Chromium reversed the action during the slow preview. The status changed twice, focus stayed on the button, and no later change restored the first result. The first interruption test exposed an active CSS transition that outlived the local animation setting. Explicitly disabling the transition fixed it.

All four local overrides, changes to system motion preference, and six paired layout and axe checks passed. The playground regression also passed. These are local motion studies. The downloaded starter and published components remain unchanged. The tests observe the live region in the DOM. Reader preference and actual screen reader announcements still need human review.
