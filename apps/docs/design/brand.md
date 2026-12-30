# Brand

**Told like a Story**<br>
**For Everyone**

In our [origin story](./story), a writer spots a mistake just after sending a chapter. The next few seconds tell the writer what kind of product they’re using. Can they fix it? Will their editor see the wrong version?

## Told like a Story

Our primary tagline applies to **every component, block, and documentation page** by default. Give people a reason to act, show what changed, and make the next decision clear. A small interaction can tell the whole story.

- **Component.** “Send for review” becomes “Sending…” If the connection fails, keep the draft and say “Draft saved here. Try sending again.”
- **Block.** Show which version the editor received. Offer “Withdraw draft” while withdrawal is possible. Once the editor starts reading, explain how to send a correction.
- **Documentation.** Let the reader try withdrawing a draft. Then let them try again after review starts. The difference between those outcomes explains when to use each action.

### Six questions before we call it finished

The [six philosophical threads](./) help us look at the same moment from different sides. These questions are for reviewing a design. The writer only needs to see the answer that matters now.

| Thread | What to ask about the review |
| --- | --- |
| Art and love | Can the editor question a passage while showing respect for its author? |
| Archetype and authenticity | Can someone who writes one chapter review another? |
| Possibility and commitment | Before sending, can the writer tell when withdrawal will stop being possible? |
| Consumer becoming creator | Can a reader turn a comment into a suggested edit that the writer can try? |
| Belonging and voice | Can the writer accept or decline that edit and keep private notes private? |
| Comparison and self-worth | Can the writer see how a passage improved without being ranked against other writers? |

## For Everyone

Our second tagline asks us to try the same design in someone else’s day. In a payroll queue, put the corrected hours and approval deadline where a manager can scan them. In a family calendar, let a child see which day everyone picked from the date and label, even if the colors look alike.

Keep the language familiar to the people doing the work. Check that someone using a keyboard can finish the task and that every change still makes sense with motion reduced.

## One identity, four Expressions

An **Expression** shapes how a moment unfolds. [Try the four Expressions](../guide/expressions) on the same chapter. The examples below show how those influences can guide the layout of an editor’s reply. Switching Expression keeps the content and the decision intact.

| Expression | Creative influence | When the editor replies |
| --- | --- | --- |
| Continuity | Anime | Keep the chapter in view as its status changes from “In review” to “Changes requested.” |
| Composition | Manga | Frame the original passage and the suggested edit side by side. |
| Dialogue | Visual novel | Pair the editor’s question with the writer’s reply options. |
| Narration | Light novel | Introduce the revision with one sentence about what changed since the last draft. |

Every Expression carries both taglines and all six threads. Color is a separate choice. **Megumi pink is the default.** The six [palettes](../guide/palettes) are Megumi, Utaha, Izumi, Michiru, Eriri, and Tomoya.

## Six elements

| Element    | Value                                                                                                                                                                                                                             | Where you see it                                                                                   |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Name       | **Blessing**. It is a nod to a fictional software circle (see the [story](./story))                                                                                                                                               | wordmark, package name                                                                             |
| Moods      | three times of day: **Daylight** (sunlit warm porcelain `#F6F1EE`, ink `#241F26`), **Golden hour** (`data-theme="golden"`, `#F6E7D4`), and **Night** (`data-theme="dark"`, starry cobalt `#111525`). One accent at a time from six [palettes](../guide/palettes) | page paper, lifted sheets, sky-ribbon hero art, anything chosen, focus |
| Geometry   | calm soft corners (`--bless-radius: 14px` for cards, un-skewed `999px` pills for buttons, switches, chips, and badges, flat `0px` manuscript underlines for fields). `--bless-lean` (−10°) stays exclusively on rectangular brand tags, eyecatches, and speaker nameplates | every card, button, field, tag, and every petal of the mark |
| Type       | three voices: UI sans (`Plus Jakarta Sans` / `Inter`), editorial serif (`--bless-font-serif`, `Newsreader` / `Georgia`) for hero titles, `BlessNovelBox`, and long-form reading, and tabular monospace (`--bless-font-mono`). Sentence case everywhere | body, labels, headings, dialogue, timestamps, quiet italic watermarks |
| Elevation  | "Light, not lines": borderless raised `surface` sheets with warm ambient shadows (`--bless-shadow-sm`, `--bless-shadow-plate`, `--bless-shadow-art`) and a luminous top edge (`--bless-edge`). Accent color stays strictly for choices and focus | popovers, menus, tooltips, toasts, modals, sheets, cards, and cover shelves |
| Voice      | dual-mode hero frame (full-bleed media when cover art exists; *Fine*-inspired sky-ribbon with notched neutral petals and outline role chips otherwise) and frosted `BlessNovelBox` with optional portrait/emblem medallion, paired with built-in drawn icons (`BlessIcon`) | home hero, landing pages, dialogue boxes, and controls |

## Mark

Five teardrop petals lean at −10°, their points facing inward. Each carries one palette color. The sixth color, Tomoya’s indigo, represents the founder of the circle that [gave us our name](./story). His place at the center stays open.

<div style="display:flex;align-items:center;gap:24px;margin:16px 0 8px">
  <img src="/logo.svg" width="96" height="96" alt="">
  <img src="/logo.svg" width="48" height="48" alt="">
  <img src="/logo.svg" width="24" height="24" alt="">
  <img src="/logo.svg" width="16" height="16" alt="">
</div>

| File                              | Use                                                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [`logo.svg`](/logo.svg)           | any background: the five colors read on light and dark                                                                          |
| [`logo-mono.svg`](/logo-mono.svg) | one color for footers and print. When you inline it on a page with the tokens, the top petal takes the accent (ink, one chosen) |
| [`favicon.svg`](/favicon.svg)     | tab icon                                                                                                                        |
| [`og.png`](/og.png)               | 1200×630 social card, composed from the system (below). Regenerate it with `pnpm docs:shots`                                    |

<img src="/og.png" alt="The OG card: mark, wordmark, tagline, a browser-framed screenshot on a plate, the watermark behind" style="border: var(--bless-border-width) solid var(--bless-color-border); margin: 8px 0 24px">

### Don't

<div class="brand-dont">
  <figure><img src="/logo.svg" alt="" style="transform: skewX(10deg)"><figcaption>change the lean</figcaption></figure>
  <figure><img src="/logo.svg" alt="" style="filter: hue-rotate(150deg)"><figcaption>recolor</figcaption></figure>
  <figure><img src="/logo.svg" alt="" style="transform: rotate(36deg)"><figcaption>rotate</figcaption></figure>
  <figure><span class="brand-dont__centre"><img src="/logo.svg" alt=""><i></i></span><figcaption>add a center</figcaption></figure>
</div>

## Wordmark

Set `Blessing` in a light sans for display. Follow it with the ink-colored `UI` tag at −10°. The letters inside the tag stay upright.

<p class="brand-wordmark">Blessing <span class="brand-wordmark__ui"><span>UI</span></span></p>

## Rules

- Keep the lean and the five. Do not straighten, outline, or re-space the petals. Do not swap the teardrop for a circle or a plate. Do not fill the center.
- Use one accent in the UI. The mark is the only place where the five palette colors sit together. Never recolor a petal.
- Clear space = half a petal's length on all sides.
- Minimum size 16px.
- Set the wordmark only in weight 100 or 300. Do not letterspace it.

<style>
.brand-wordmark {
  margin: 16px 0;
  font-family: var(--bless-font-sans);
  font-size: 56px;
  font-weight: var(--bless-font-weight-thin);
  letter-spacing: var(--bless-tracking-tight);
  line-height: var(--bless-leading-none);
}
.brand-wordmark__ui {
  display: inline-block;
  position: relative;
  top: -0.15em;
  padding: var(--bless-space-2) var(--bless-space-3);
  border-radius: var(--bless-radius-plate);
  background: var(--bless-color-text);
  color: var(--bless-color-on-text);
  font-size: 18px;
  font-weight: var(--bless-font-weight-bold);
  letter-spacing: var(--bless-tracking-wider);
  vertical-align: middle;
  transform: skewX(var(--bless-lean));
}
.brand-wordmark__ui > span {
  display: inline-block;
  transform: skewX(calc(-1 * var(--bless-lean)));
}
.brand-dont {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  margin: 8px 0 24px;
}
.brand-dont figure {
  margin: 0;
  text-align: center;
  position: relative;
}
.brand-dont img {
  width: 64px;
  height: 64px;
  display: block;
  margin: 0 auto 6px;
}
.brand-dont figure::before {
  content: "";
  position: absolute;
  left: 4px;
  right: 4px;
  top: 32px;
  height: 2px;
  background: var(--bless-color-danger);
  transform: rotate(-30deg);
}
.brand-dont figcaption {
  font-size: var(--bless-text-xs);
  color: var(--bless-color-text-muted);
}
.brand-dont__centre {
  position: relative;
  display: block;
}
.brand-dont__centre i {
  position: absolute;
  left: 50%;
  top: 32px;
  width: 10px;
  height: 7px;
  margin: -3px 0 0 -5px;
  background: #5870f8;
  transform: skewX(var(--bless-lean));
}
</style>
