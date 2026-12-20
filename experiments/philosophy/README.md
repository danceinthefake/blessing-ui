# Experiment 1 · From six threads to design rules

A writer sends a chapter. The connection drops. The editor may already have the draft. Then the writer spots a mistake.

What should the interface remember? What can it promise? Who gets to decide what happens next?

This study uses the same chapter review to explore **three possible rules for each of the [six threads](../../apps/docs/design/index.md)**. It draws on the [Story](../../apps/docs/design/story.md) and [Brand](../../apps/docs/design/brand.md). These are candidates for the next design language. The shipped components and their rules stay unchanged.

## How to read the experiment

Read each thread from the human tension to a concrete behavior. The first column gives the experience we hope to create. The second explains why that experience follows from the philosophy. The third proposes a rule that a component, a block, or a documentation example can show. The last describes a way to challenge it.

The three alternatives within a thread compete for emphasis. They can coexist. Choosing a direction later should never require losing an accessibility feature or making a promise the product cannot keep.

## 1. Art and love

Admiring a work can leave the person who made it feeling unseen. Following a calling may also mean leaving someone we care about. A review puts both pressures in one place. A chapter can need substantial changes while its writer still deserves a considerate reply.

| Experience | Principle and reason | Candidate rule | Test |
| --- | --- | --- | --- |
| **A · I know what to improve.** | Criticism can feel like a verdict on the author. Give it an exact subject. | Anchor each review note to the passage or decision it concerns. Keep that reference when the note collapses. | Collapse three notes. Can the writer find which sentence needs work without opening all three? |
| **B · My effort still counts.** | A person can spend hours on work that receives a one-word verdict. Make room to acknowledge what survives revision. | In a change request, let a reviewer mark a passage to keep alongside one to revise. Keep both visible in the summary. | Can the writer identify what to preserve? Leave the first field empty and check that the system invents no praise. |
| **C · I can leave with care.** | Someone may need to step away from a project they love. Make responsibility visible through the departure. | When an editor hands over a review, show who owns it until the next editor accepts. Give the writer a contact throughout. | Have the replacement decline. Can the writer still tell whom to ask? |

**Tension.** A gives precise direction, B protects valued work, and C protects a relationship over time. Test whether A and B together make a one-line correction feel like a performance review.

## 2. Archetype and authenticity

A familiar role helps us recognize someone quickly. It becomes a poor guide when we stop looking. A writer may welcome the role of editor tomorrow, or already hold both roles on different chapters.

| Experience | Principle and reason | Candidate rule | Test |
| --- | --- | --- | --- |
| **A · You see what I’m doing here.** | A role gains meaning from the situation. Attach it to the work in question. | Pair a role label with its scope in the participant list and accessible name, such as “Maya, reviewer for chapter 4.” | Give Maya two roles in adjacent chapters. Can a reader tell which applies in each? |
| **B · I can change direction.** | A person can choose a different part. Keep a change of perspective reversible. | Offer an authorized reader preview from the editor. Restore the draft, selection, and focus on return. | Preview an unsaved paragraph and come back by keyboard. Did any work disappear or become public? |
| **C · I can speak for myself.** | An assigned title can miss how someone wants to be known. Separate self-description from authority. | Let contributors choose a byline. Show publishing permission separately wherever it affects an action. | Change a byline to “Editor.” Check that access stays unchanged and a teammate can still identify who can publish. |

**Tension.** A makes a role precise, B makes it possible to inhabit another, and C lets someone define how they appear. Drop any extra label that offers no useful distinction in a single-author draft.

## 3. Possibility and commitment

Before a choice, several endings feel possible. Once someone acts on it, other people begin to rely on one future. A meaningful choice has a boundary, a moment of uncertainty, and an aftermath.

| Experience | Principle and reason | Candidate rule | Test |
| --- | --- | --- | --- |
| **A · I know what I’m choosing.** | People can weigh a choice only while alternatives remain open. | Put the consequence beside the relevant action before it is taken. For example, “You can withdraw until review starts.” | Before sending, ask when withdrawal ends. Can someone answer without opening help? |
| **B · I know where things stand.** | An intention and a received commitment can diverge. Give uncertainty a visible state. | Distinguish sending, confirmed receipt, confirmed failure, and unknown receipt. Offer a status check when the reply is lost. | Drop the reply after the editor receives the draft. Can the writer establish receipt without sending twice? |
| **C · I still have a next move.** | Losing one future leaves the relationship to continue. Show what remains possible. | When review starts, replace withdrawal with a reason and a route to propose a correction. Preserve the writer’s place. | Start review just as the writer requests withdrawal. Can they reach the correction action without reopening the chapter? |

**Tension.** A protects the moment before commitment, B protects trust during it, and C carries the story beyond it. One always-visible warning cannot do all three jobs.

## 4. Consumer becoming creator

A reader notices an awkward sentence. A creator has to imagine how another person will read the replacement. Someone else must then decide whether that replacement belongs in the chapter.

| Experience | Principle and reason | Candidate rule | Test |
| --- | --- | --- | --- |
| **A · I can answer what I read.** | The impulse to create often starts at a specific line. Keep that starting point. | Let a permitted reader turn a selected passage into a suggestion. Also offer a keyboard action for the current paragraph. | Start a suggestion without a pointer. Cancel it and check that reading resumes at the same paragraph. |
| **B · I can experience what I made.** | Craft involves imagining the next reader’s experience. Make the result available before committing it. | Preview the proposed sentence in its surrounding paragraph, with an easy way to compare the original. | Give the replacement a pronoun that conflicts with the preceding sentence. Can a reviewer spot the problem in context? |
| **C · Someone can build on my work.** | A contribution creates a dependency. Make the handoff usable. | Attach the source revision and intended recipient to a suggestion. Flag a changed passage before anyone applies it. | Edit the source while the suggestion is open. Can the recipient reconcile both versions without overwriting newer work? |

**Tension.** A invites the first contribution, B improves its quality, and C makes it safe to pass along. A reading surface should still be comfortable for someone who never intends to edit.

## 5. Belonging and voice

A group can make room for a person by respecting what they keep private and by involving them in what changes their work. A writer who wants help may still want the final decision.

| Experience | Principle and reason | Candidate rule | Test |
| --- | --- | --- | --- |
| **A · I know who can see this.** | Belonging can become costly when joining means disclosing too much. | Keep private notes separate from shared comments. Name the audience at the point of writing and before sharing. | Switch from a private note to a team reply. Verify that private text stays out of the reply and the recipient’s view. |
| **B · Help leaves me a choice.** | A generous intervention can still take control away. Preserve a decision for the affected person. | Show a proposed edit beside its effect. Let the writer accept, decline, or defer without silently applying it. | Defer an edit, leave, and return. Can the writer find the pending choice with the original intact? |
| **C · My answer has a place.** | Being invited to speak means little when the outcome disappears. Close the conversation. | Keep a response and its disposition together. Distinguish “Seen,” “Discussed,” and “Applied” only when the system knows each occurred. | Reject a suggestion with a reason. Can its author find that reason without mistaking acknowledgment for acceptance? |

**Tension.** A protects silence, B protects choice, and C protects the value of speaking. C must respect the audience established by A. A private explanation stays private.

## 6. Comparison and self-worth

Another artist’s ability can unsettle us, teach us something, or give us a chance to help. What we place side by side influences which of those paths feels available.

| Experience | Principle and reason | Candidate rule | Test |
| --- | --- | --- | --- |
| **A · I can see my growth.** | A public ranking can obscure an individual change. Give progress a personal reference point. | Compare a draft with its own earlier revision. Identify what changed in words as well as color. | Hide author names and remove color. Can a reader locate the rewritten ending and describe the change? |
| **B · I can learn how you did it.** | Another person’s success becomes teachable when their choices are visible. | Pair a worked example with the decision behind it and a way to try the same change in a copy. | Can a learner apply the technique to a different paragraph without changing the example? |
| **C · I have something to offer.** | Someone struggling with one skill may be able to help with another. Give expertise a specific use. | Attach a request for help to a task, such as “Check dialogue timing.” Let someone offer help without displaying a global skill score. | Give a first-time contributor relevant experience. Can they find and offer help without a prior ranking? |

**Tension.** A looks backward, B looks to a peer, and C turns outward. A comparison may still need a shared standard when people must meet a publishing requirement. Name that requirement directly.

## A first test of the reasoning

Consider a proposed rule for commitment. “After Send, show success or failure.” It sounds clear until the server accepts the chapter and the reply never arrives. Calling it a failure encourages another submission. Calling it a success might hide a lost draft.

I explored a small state model of **3B** and **3C**. With no exit from unknown receipt, the shortest dead end was **Draft → Send → Sending → Response lost → Unknown**. The revised model adds a status check for both send and withdrawal. Each row below lists one transition per event.

| From | Event and destination |
| --- | --- |
| Draft | Send → Sending |
| Sending | Received → Waiting · Confirmed failure → Failed · Response lost → Unknown |
| Failed | Edit → Draft · Retry → Sending |
| Waiting | Withdraw → Withdrawing · Review starts → Reviewing |
| Withdrawing | Accepted → Draft · Review already started → Reviewing · Response lost → Unknown |
| Unknown | Check status → Checking |
| Checking | Still unknown → Unknown · Unsent or withdrawn → Draft · Received → Waiting · Review started → Reviewing |
| Reviewing | Offer correction → Correction |

The revised model had **nine reachable states, seventeen transitions, and no dead ends** with Correction as the sole planned stopping point. It assumes a reliable way to look up the submission. Repeated checks can still loop forever. Without a lookup, give the writer a reference and a way to get help. The model cannot establish whether people understand the labels or whether a real service prevents duplicates.

This changes the question for a component author. A button can show that work is underway. The surrounding review block knows which chapter and which request are pending. The docs must explain how the application supplies that information. Otherwise the example teaches a promise the button cannot keep.

## Can the story travel?

**Told like a Story** applies at every scale. **For Everyone** asks whether the same rule helps people outside the original example. Use these proposed cases to challenge 3B before expanding to the other candidates.

| Setting | Component | Block | Documentation exercise |
| --- | --- | --- | --- |
| Creative studio | “Checking delivery…” | Keep the chapter and recipient in view. | Lose the response, find the received revision, then offer a correction. |
| Payroll | “Checking submission…” | Keep the pay period, employee, and approval deadline together. | Lose the response while a manager approves. Recover the approval record without resubmitting hours. |
| Family calendar | “Checking your reply…” | Keep the chosen day beside the family’s replies. | Interrupt a date change. Let someone find which day was saved without relying on color. |

### One outcome in four Expressions

All six threads apply in every Expression. Hold the outcome fixed while changing how the person follows it. These are directions for later prototypes, with no new component API implied.

| Expression | Inspiration | How to tell the story of confirmed receipt | What remains with animation off |
| --- | --- | --- | --- |
| Continuity | Anime | Follow the draft from the send action into the review queue. | The same chapter title and revision identify the result. |
| Composition | Manga | Frame the submitted work and its receipt as a pair. | Reading order and labels connect the two. |
| Dialogue | Visual novel | Let the service answer the writer’s request. | An attributed reply names the received revision. |
| Narration | Light novel | Carry the action into a short account of what happened next. | A dated sentence identifies the handoff and the next person. |

Use **Megumi pink** first. Repeat with Utaha, Izumi, Michiru, Eriri, and Tomoya independently of Expression. Keep the same facts, available actions, accessible names, and keyboard order. The anime influence should be recognizable in framing and timing even in a professional tool. Let a busy payroll row tell its story in a few words.

## What to carry into Experiment 2

Start with **3B, 5B, and 6A** in one review. The writer must establish which version arrived, decide whether to accept help, and see what the change would do. Together they expose a conflict worth testing. Showing every detail at once may bury the decision. Hiding the comparison may make acceptance a guess.

Compare alternatives on the same facts and task. Ask someone to identify the current version, explain what is still editable, and make one correction. Record wrong answers, repeated actions, lost work, and requests for help. Then remove one proposed treatment and repeat with a different example. Keep a treatment only if its absence costs understanding, control, or a recognizable part of the story.

For the later prototype, check narrow and wide layouts, long translations, zoom, contrast, keyboard focus, screen reader announcements, and touch. Reserve space for pending feedback. Keep repeated actions apart from destructive ones. Test each Expression with its own motion, with component animation disabled, and with reduced motion taking precedence. Check that people can still explain what happened when the animation is gone.

Only the small state model has been explored here. The eighteen human outcomes are hypotheses awaiting prototypes and observation.

Continue to [Experiment 2 · Three ways to tell the same story](languages.md).

Read [The last train left at six](REPORT.md) for the conclusions across all twelve experiments.
