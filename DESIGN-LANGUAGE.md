# Blessing UI — design language

Status: **implemented.** The component library is Svelte 5. The docs site is Astro Starlight. Vue 0.14 stays in `packages/vue` and does not gain features. All seven build steps below are in the library (September 2026). Decisions still open are listed at the end.

A revamp is decided but not built yet (2026-11-25). See [Revamp 2026-11](#revamp-2026-11) at the end. Until it is built, the rest of this file describes the library as it is.

Blessing UI takes the six philosophical threads of _Saekano_ as its design rules. At rest a control is calm and upright. A look at it makes it lean. A choice fills it with color. A group fuses it with its neighbors. Here the threads are abstract principles. They are not tied to any character, palette, or color.

The user-facing version is the [Design language](https://danceinthefake.github.io/blessing-ui/design/) page of the docs. This file keeps the build record.

## The six threads

The series is built on six ideas, each lived through several characters rather than owned by one:

| Thread                                 | The idea in the series                                                                                                 |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Art and love                           | Some callings ask you to leave the people who made you. The series refuses to call that only betrayal or only courage. |
| Archetype and authenticity             | A genre is a wardrobe of costumes. Being real is refusing to wear one, and being seen accurately by someone who looks. |
| Possibility and commitment             | A harem story lives on open doors. Growing up means finally closing them, and accepting the loss.                      |
| Consumer becoming creator              | To love a story is to receive it. To make one is to answer for it. Passion has to become craft.                        |
| Pride and belonging                    | Pride is armor, and armor keeps friends out. Belonging asks what we set down, and whether it was ever really us.       |
| Talent and the fear of being surpassed | Talent lifts the one who carries it and unsettles everyone beside it. A pupil repays a teacher by surpassing them.     |

## As design rules

Each thread becomes one rule a component can show: a shape, a behavior, or a limit on what the library will do.

| Thread                                 | Design idea                            | Concrete form                                                                                                                                                                                                                                                                   |
| -------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Art and love                           | Never break the people for the work    | **Care over spectacle.** Every motion can be interrupted and reversed. Destructive actions prefer undo over a confirm dialog. Reduced motion means instant. Contrast wins over looks. A person feels this rule more than sees it, but it is still a rule.                       |
| Archetype and authenticity             | No costume, revealed to whoever looks  | **Lean on attention.** At rest, controls stand upright and plain. On hover, focus, or press they lean −10°. They show their character only to the person who engages with them. The lean is a response, not decoration.                                                         |
| Possibility and commitment             | Choosing fills, and color means chosen | **Accent only on the committed.** Idle things are ink and outline. A chosen thing (selected, active, pressed, confirmed) fills with the accent. The place of the color on a screen tells you what the person decided.                                                           |
| Consumer becoming creator              | Reading turns into writing             | **Write on the page.** Fields look like lines you write on (an underline, a manuscript). Editing in place is a first-class pattern, not a separate component.                                                                                                                   |
| Pride and belonging                    | Armor apart, one shape together        | **Fuse when grouped.** Things that belong together share one continuous plate: button groups, an input with its add-ons, a selected date range, and chips chosen together. Each part alone keeps its own edge. Together, the inner edges disappear.                             |
| Talent and the fear of being surpassed | Outgrowing the frame                   | **Overflow.** Big type (watermarks, hanging headlines, a finished progress bar) can break out of its container on purpose. Growth shows as exceeding a boundary, not filling one. At most one thing overflows per screen. If more things overflow, none of them means anything. |

## A screen with all six at work

At rest, a screen is calm: upright plates in ink and fields you write on. Engaging with something leans it. Choosing it fills it with color. Grouping it fuses it with its neighbors. Big type spills past its frame.

This keeps the library recognizable, even as a single button inside the layout of someone else. A purely calm, upright style does not have this strength.

**It settles the cut vs petal question.** The base shape is the upright plate with a whole, square outline. The −10° lean moves from decoration to a behavior and becomes the signature. Corner radius no longer carries the identity.

## The mark

The mark comes from the logo of the circle Blessing Software in the series: a colorful, circular five-petal flower. We redrew it in the terms of the system and did not copy it. It has five teardrop petals around an empty middle. Each petal is sharp at the center and soft outside.

1. **The flower** (upright): the circle's logo, redrawn.
2. **The leaning flower** (chosen, the primary mark): the same petals with the house −10° lean, so the flower turns slightly.
3. **Ink, one chosen:** for small sizes and one-color use. It is the flower in ink with one petal in the accent (color means chosen).

The earlier mark was five skewed plates in a ring. The system builds it, but it no longer reads as a flower. We tried abstract marks (an open plate, woven threads, an overflowing B) and set them aside. The mark must come from the flower of Blessing Software.

## Weighting

The threads are not equal. The title of the series is about raising a heroine who fits no type. This puts authenticity and creation at its center. Commitment drives its ending.

| Level                       | Thread → rule                                                                                   | Role                                                                                                                                                        |
| --------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overrides all               | Art and love → care over spectacle                                                              | When rules conflict, care wins. The lean turns off under reduced motion, contrast beats looks, and undo is preferred over a confirm dialog.                 |
| Signature (every component) | Archetype and authenticity → lean on attention. Possibility and commitment → color means chosen | These two rules make the library recognizable.                                                                                                              |
| Core surface                | Consumer becoming creator → write on the page                                                   | Every input: underline fields and edit in place. The people who use a UI library make something themselves.                                                 |
| Used sparingly              | Pride and belonging → fuse when grouped. Talent → overflow                                      | Use them only where the structure calls for them. Allow overflow at most once per screen. Otherwise it turns into spectacle and breaks care over spectacle. |

## Buttons

"Color means chosen" applies to main buttons too. A main button at rest is an option that the page offers. It is not a choice that the person made. If you color it, you choose for the person. A colorful call-to-action is the kind of stock costume that the authenticity thread refuses.

| Button    | At rest              | Hover             | Focus                   | Pressed / confirmed |
| --------- | -------------------- | ----------------- | ----------------------- | ------------------- |
| Main      | solid ink fill, bold | fades, leans −10° | leans −10°, accent ring | fills with accent   |
| Secondary | ink outline          | fades, leans −10° | leans −10°, accent ring | fills with accent   |

The main button stands out by weight (solid against outline), not by color. On any screen, the only color is what the user chose.

## Motion

Motion follows the three layers of the series. The base is soft: an appearance rises out of a short soft focus and settles. The voice is for the parts that talk: dialogs and toasts wipe up like the text box of a visual novel. Flair is the comedy beat: a pop or a shake, opt-in only. Care over spectacle still overrides all three. Hover stays a fade and a lean, calm motion removes travel and flair, and reduced motion removes everything. See `apps/docs/src/content/docs/guide/motion.mdx`.

## Build order

1. [x] Care rules: interruptible motion, reduced motion, and contrast. Every later rule must respect them.
2. [x] Color means chosen: tokens, and ink at rest across all components.
3. [x] Lean on hover and focus.
4. [x] Write on the page: fields and inplace editing.
5. [x] Fuse when grouped: button groups, input add-ons, date ranges.
6. [x] Overflow: headlines, watermarks, finished progress.
7. [x] The mark: the leaning flower in the docs and README.

## Trade-offs

- **Tried and dropped: the open corner.** A gap in each outline (closing when chosen) read as a broken border. The cover square that it needed showed as a notch inside solid buttons. Outlines stay whole.
- **Lean on attention cannot be the only focus signal.** The focus ring stays for keyboard users. Under reduced motion the lean switches without animating.
- **Color means chosen is the biggest behavior change.** Main buttons are ink until pressed. A call to action stands out by weight, not by color. People who are used to colored call-to-action buttons can find it quiet at first.
- **Scope:** a larger rework than a shape swap. It covers tokens, at-rest and active styles across many components, and the logo.

## Open decisions

- [x] Does "color means chosen" apply to main buttons? **Yes.** Main buttons are solid ink at rest and take the accent when pressed (see Buttons).
- [x] Which flower to develop? **The leaning flower** is the primary mark. The ink version stays for small and one-color use.
- [x] Which threads to weight differently? **Yes.** See Weighting.

<a id="revamp-2026-11"></a>

## Revamp 2026-11

Status: **implemented** (steps 1–4 done 2026-11-25). The owner found that the library looks generic and not modern. The exploration is in a private repository of the owner. It has the reference frames from the anime, the measured palette, and two mocks.

The six rules are not the cause. The cause is the visual layer. It has tracked uppercase labels everywhere and the thin eyecatch band on each page. It also has a small scale, Unicode characters as icons, and flat grey surfaces. The frames of the anime show the other way: light and space in place of lines, warm paper in place of grey, close framing, one strong color in each frame, and the time of day as the mood.

Decisions of the owner (2026-11-25):

1. **Soft corners.** Plates, cards, and fields get a soft radius, and buttons and chips are round. This replaces "one shape: the upright square plate" in the Weighting table and in the principles of DESIGN.md. The −10° lean stays, as the reaction to hover, focus, and press.
2. **Three moods.** The time of day replaces light and dark. Daylight is the light theme (paper `#EDE6E1`, ink `#262228`). Night is the dark theme. Golden hour is a third, warm theme. The six palettes stay, and each one gives the accent inside each mood. `data-theme="light"` and `"dark"` keep working.
3. **Type.** Text uses weights 400 to 650, in sentence case. The rule "700 uppercase tracked for the UI" goes. Weight 100 stays only for the one overflow word of a screen.
4. **The visual-novel text box** becomes a component of the library (gap log of blessing.id).
5. **What stays.** Care over spectacle, color means chosen, and the lean on attention stay. Write on the page, fuse when grouped, and one overflow on a screen stay. The leaning flower mark stays.

6. **Soft shadows replace the plate motif** (decided 2026-11-25). The plate put an accent line behind each floating thing, so a menu or a tooltip showed color with no choice. That breaks color means chosen. A floating thing now has a soft, wide shadow tinted with the warm ink, not black. In Night a shadow does not show on a dark page, so a raised surface gets a lighter fill and a faint top edge. The accent stays for the focus ring and for what the person chose.
7. **The docs home is revamped too** (decided 2026-11-25). The eyecatch band goes from the docs home and from the strip over each page. A hero frame with neutral art of our own replaces it.
8. **The neutral art is abstract** (decided 2026-11-25). It is drawn from the measured palette of each mood: sky gradients, light leaks, and petals. It has no character and no frame of the anime.

Build order:

1. [x] Tokens: paper and ink, the three moods, the radii, the type scale, and the shadows (2026-11-25).
2. [x] Drawn icons, and the visual-novel text box (2026-11-25).
3. [x] The components and the docs, with neutral art of our own. The docs home gets a hero frame in place of the eyecatch band (2026-11-25).
4. [x] The apps of blessing.id (2026-11-25).

<a id="revamp-2026-11-r2"></a>

## Revamp 2026-11 — Revision 2 (Unified v3 · Lively)

Status: **decided and locked (2026-11-25), ready for implementation.** A post-ship re-review of Pass 1 found six CSS regressions where earlier site-era rules (`opacity: 0.6` hover, `-10deg` skew on `999px` pills, `8px` radius on underline-only inputs, bordered flat `BlessCard` defaults, tight `32px` buttons, Roboto-only typography) collided with the new anime-scene tokens.

After exploring three pure directions (`A · Sakura Slope`, `B · Flat Print`, `C · Backlit Cel`) and comparing four unified iterations (`Claude Mock`, `Unified v1`, `Unified v2`, `Unified v3 Lively`) in the private exploration repository, the owner locked **Unified v3 (Lively)** to synthesize the official sites, the anime scenes, and all six Blessing rules without CSS clashes:

1. **Luminous sunlit moods.** Refine Daylight to warm sunlit porcelain (`#F6F1EE` paper → `#FFFEFD` lifted sheet, `#E8E1DC` recessed well, `#241F26` ink) with blush-sakura + cerulean sky ambient bloom and delicate top-margin neutral petals; keep Golden hour (`#F6E7D4` → `#FFF9F1`); deepen Night toward the starry cobalt bridge (`#111525` → `#1C2136` with `1px` top specular rim).
2. **Airy borderless header & ink app tag.** Keep the top bar transparent and borderless so ambient light flows to the top edge; place the active nav item on a lifted `sheet` pill with an accent dot; keep the `-10deg` app tag in **ink** at rest so accent color stays strictly reserved for chosen/active states (_color means chosen_).
3. **True "Light, not lines" elevation & card-less media shelves.** Default `BlessCard` to `surface: "surface"` and `bordered: false` with soft ambient lift. Render album/book/episode shelves bare on the paper with tinted shadows, corner status badges, and hover-bloom play medallions.
4. **Clean workhorse geometry + intentional `-10deg` signatures.** Keep calm `14–16px` cards, **un-skewed `999px` pill buttons** (`36–38px` `md` height) with springy micro-lift, and **flat `0px`-radius manuscript underline inputs**. Reserve `-10deg` strictly for rectangular brand tags, eyecatches, and `BlessNovelBox` speaker nameplates.
5. **Retire `opacity: 0.6` hover (Care over spectacle).** Replace hover opacity fade across interactive controls with tactile tone-shift + lift + soft shadow, maintaining ≥ 4.5:1 WCAG AA contrast across all 6 character palettes × 3 moods.
6. **Three-voice typography.** Standardize UI sans (`Plus Jakarta Sans` / `Inter`), first-class editorial serif (`--bl-font-serif` for hero headlines, `BlessNovelBox`, and long-form reading), and tabular monospace for track indices, timestamps, and cut codes.
7. **Living `BlessNovelBox` & playback vitality.** Style `BlessNovelBox` as a frosted translucent frame with subtle accent rim, serif voice, `-10deg` speaker tag, bobbing continue chevron (`▾`), and an optional circular portrait medallion slot (defaulting to the 5-petal flower mark in neutral usage). Add subtle live EQ wave bars and slim accent progress hairlines for active media items and floating pill docks; pause all ambient/EQ/bobbing animation under `prefers-reduced-motion` and Calm motion.
8. **Dual-mode `HeroFrame` & soft-wash `BlessBadge`.** Default `BlessBadge` to soft tinted wash (`solid` opt-in). Support both full-bleed `21:9` media heroes (when cover/episode art exists, with live status pill, quiet ultra-light italic watermark, and bottom progress glow) and _Fine_-inspired sky/dusk/night ribbon heroes with notched neutral petals and fine outline role chips (when there is no photo, including docs).

Build order:

1. [x] Tokens & typography: porcelain/amber/cobalt mood refinements, ambient bloom tokens, `--bl-font-serif` / UI sans / mono tokens, hover tone tokens (2026-11-25).
2. [x] Core component updates: `BlessButton` (remove hover opacity/pill-skew, 36–38px `md`, spring lift), `BlessInput` (`border-radius: 0` underline), `BlessCard` (borderless `surface` default), `BlessBadge` (soft-wash default), `BlessTabs` / `BlessSwitch` / `BlessChip` (remove `0.6` hover, outline role chip), `BlessNovelBox` (frosted frame, serif voice, optional portrait medallion slot, bobbing chevron with reduced-motion guard) (2026-11-25).
3. [x] Docs & neutral art: dual-mode hero frame (sky-ribbon with notched petals, quiet italic watermark, outline role chips) across the docs site (then VitePress), the design pages, and README/guides (2026-11-25).
4. [x] Apps (`blessing-id`): transparent borderless `AppHeader` with ink `-10deg` app tag & ringed avatar, dual-mode `HeroFrame`, card-less cover shelves with hover play medallions, live EQ & progress bars in `listen`/`watch`, frosted `NovelBox`, self-hosted Plus Jakarta Sans + Newsreader webfonts, and shared `--bless-font-serif` across `listen`, `read`, `watch`, and `my` (2026-11-25).
