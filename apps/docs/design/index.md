---
title: Design language
---

# Design language

A writer saves a draft, but the reply to the editor fails. What should the writer see?

> **Draft saved. Reply not sent.**<br>
> Retry reply

[See how the interaction works](#how-we-design-an-interaction) or [try the rules](#the-rules).

## Explore the design {#the-rest-of-this-volume}

<ChapterCards :items="[
  { title: 'Brand', text: 'The mark, the wordmark, and the elements that every part uses.', link: '/design/brand' },
  { title: 'Story', text: 'Where the look came from, and what we added.', link: '/design/story' },
  { title: 'Site types', text: '18 kinds of sites, and the parts that serve each kind.', link: '/design/site-types' },
  { title: 'Credits', text: 'The sources, standards, and tools that we used.', link: '/design/credits' },
]" />

## How we design an interaction

Blessing UI uses one design language. We ask three questions for every component, block, and documentation example.

- **Manuscript** asks what the person must understand. The draft is safe.
- **Threshold** asks what the person can decide. “Retry reply” sends only the reply.
- **Exchange** asks what response the person needs. The writer needs to know whether the editor received the decision.

The purpose determines which principle leads. Threshold leads when a dialog asks for permission. Exchange leads when it reports a failure. Manuscript keeps the work visible throughout.

We apply the same questions to Continuity, Composition, Dialogue, and Narration. Each [Expression](/design/brand) can present the moment differently. The choice and its consequences stay the same. The library team selects the emphasis during design. Applications need no extra setting.

## The six threads

Blessing UI draws on six threads we see in _Saenai Heroine no Sodatekata_ (_Saekano_). Each thread runs through several lives in the story. All six carry across every theme and color palette. The [story](/design/story) traces that inspiration. The [brand](/design/brand) shows how we express it visually.

### 1. Art and love

We can fall in love with someone’s work before we know the person who made it. To be treasured as an artist can leave us wondering whether we are loved as a person. Sometimes the very calling that brought us close asks one of us to leave.

### 2. Archetype and authenticity

Sometimes we recognize the heroine before we recognize the girl in front of us. She may refuse the part, rewrite it or want it fiercely. Seeing her clearly means letting her answer change what we thought the story was about.

### 3. Possibility and commitment

While every ending is possible, each of us can imagine a place in the last scene. Choosing one future costs us others, including some we imagined together. After the choice comes a quieter question. What can we still be to each other?

### 4. Consumer becoming creator

Sometimes a story stays with us until we want to answer it with one of our own. Craft begins when we imagine the experience of the next reader or player. Creation becomes a shared responsibility when someone else counts on us to make their part possible.

### 5. Belonging and voice

We learn what to hide from what it has cost us to be seen. To belong is to have room for what we keep to ourselves and a voice in what we share. Even when someone steps in to help, the part of our life they hold in their hands is still ours.

### 6. Comparison and self-worth

Someone else’s gift can show us what is possible and make us wonder what we have left to offer. We may envy the very person we want to learn from. Sometimes we discover what we can give by helping that person go further.

## The rules

Here’s how the current library puts these ideas into practice. A control lifts softly under your pointer. A choice fills it with color. Tags and nameplates carry the −10° lean, and groups share an outline.

| Thread                                 | Rule                    | In the library                                                                                                                                                                                                                                                                                                                                                                              |
| -------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Art and love                           | **Care over spectacle** | Every motion can be interrupted. Reduced motion means instant. Destructive actions prefer undo over a confirm dialog. Contrast wins over looks. A person feels this rule more than sees it, but it is still a rule.                                                                                                                                                                         |
| Archetype and authenticity             | **Lean on attention**   | Pill controls stand upright at rest and respond with an AA-safe tone shift and soft lift (`--bless-hover-lift`) on hover without distorting their shape. The signature −10° lean (`--bless-lean`, mirrored in RTL) stays strictly on rectangular app tags, eyecatches, speaker nameplates, and grouped plates so it stays legible and distinctive. The focus ring stays, so motion is never the only signal. |
| Possibility and commitment             | **Color means chosen**  | Idle things are ink and outline. A chosen thing (selected, active, open, pressed, or done) fills with the accent. Hover never adds color. The focus ring and links keep the accent, so they stay findable. The place of the color on a screen tells you what the person decided.                                                                                                            |
| Consumer becoming creator              | **Write on the page**   | A field is a line you write on, not a box to fill in. The accent line grows under it while you write. Reading turns into writing in place, so use [Inplace](/components/inplace) instead of a separate edit form.                                                                                                                                                                           |
| Belonging and voice                    | **Fuse when grouped**   | Things that belong together share one plate. A ButtonGroup is one outline and leans as one. An InputGroup is one field. A ToggleGroup is one plate too. A chosen date range is one band. Each part alone keeps its own edge.                                                                                                                                                                |
| Comparison and self-worth              | **Overflow, once**      | Growth shows as outgrowing a frame. The watermark and the hanging headline spill past their section, and a finished Progress bar runs past its track. At most one thing overflows per screen. If more things overflow, none of them means anything.                                                                                                                                         |

<Demo title="Try them — hover, press, choose, write, finish">
  <DesignRules />
  <template #code>

<<< ../demos/DesignRules.svelte

  </template>
</Demo>

## Weighting

The current library gives the rules different priorities. Care takes precedence when rules conflict.

| Level                       | Rule                                   | Role                                                                                                                          |
| --------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Overrides all               | Care over spectacle                    | When rules conflict, care wins. The lean stops animating under reduced motion, contrast beats looks, and undo beats a dialog. |
| Signature (every component) | Lean on attention · Color means chosen | These two rules make the library recognizable, even as a single button inside the layout of someone else.                     |
| Core surface                | Write on the page                      | Every input. The people using a UI library are themselves making something.                                                   |
| Used sparingly              | Fuse when grouped · Overflow, once     | Use them only where the structure calls for them. Otherwise they turn into spectacle and break care over spectacle.           |

## Buttons

Color means chosen applies to the main button too. A main button at rest is an option that the page offers. It is not a choice that the person made. If you color it, you choose for the person.

| Button    | At rest              | Hover (≥ 4.5:1 AA)         | Focus              | Pressed           |
| --------- | -------------------- | -------------------------- | ------------------ | ----------------- |
| Main      | solid ink pill, bold | tone-shift + spring lift   | accent focus ring  | fills with accent |
| Secondary | surface outline pill | soft well fill + lift      | accent focus ring  | fills with accent |

The main button stands out by weight (solid against outline), not by color. Hover never washes out contrast with `opacity: 0.6`.

## Shape, moods, and light

Cards and panels use calm soft corners (`--bless-radius: 14px`) with borderless `surface` elevation ("Light, not lines"). Buttons, switches, chips, and soft-wash badges are clean un-skewed pills (`--bless-radius-pill`), and inputs are flat `0px`-radius manuscript underlines ("Write on the page"). The −10° lean (`--bless-lean`) stays strictly on rectangular app tags, eyecatches, and `BlessNovelBox` speaker nameplates. Three moods—sunlit porcelain **Daylight**, backlit **Golden hour**, and starry cobalt **Night**—set paper and light, paired with three typographic voices (UI sans, `--bless-font-serif`, and tabular monospace) while six character palettes supply the accent. The teardrop lives in the [mark](/design/brand#mark). [Conventions](/guide/conventions#shape) shows the tokens in practice.

## Motion

Motion follows the series in three layers. Most scenes of the series are calm, so the base layer is a soft rise when a part appears. The game in the story talks through text boxes, so the parts that talk to the person (a dialog, a toast, a tooltip) arrive with a snap, like a text box. The comedy beats are short breaks, so the flair layer (a pop, a shake) turns on only with `data-flair`. Care over spectacle sets the limits. Calm motion only fades, and reduced motion in the system turns all motion off. The [motion guide](/guide/motion) shows the tokens and the classes.

<script setup>
import DesignRules from "../demos/DesignRules.svelte?island";
</script>
