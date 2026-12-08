# Build notes — the card next to every spread

Every spread in Figma gets a **Build notes** frame next to its Desktop/Mobile
pair (420 px wide, same row, right of the mobile frame). It is the handover to
whoever (person or agent) builds the page in Maglr, and it is what the reviewer reads
to judge whether the design "lands" in Maglr. Write it so a builder needs no
other context.

## Template (keep the order, skip lines that do not apply)

```
NN · TITLE — <surface>[ + treatment]
FORMAT    <scene type> · <design type> · <height>            e.g. normal · grid · 100vh hero
SCENES    <n> in this spread: <how they switch>             e.g. 3 horizontal scenes, Tab chip links
LAYOUT    <root grid / rows> desktop → mobile               e.g. 12 col, 8|4 → stacked, photo first
MEDIA     <element> <source> <crop/fit>                     e.g. row background image, cover, focus top
INTERACT  <trigger> → <action>                              e.g. "Read more" → expand (Scrollpage) scene 2
MOTION    <element> <preset/trigger> <timing>               e.g. stats fade-in-viewport 0.5 s, stagger 0.15
MOBILE    what changes on the phone (order, hidden, crop, size)
ASSETS    what must be replaced / exported / uploaded (stock source + id)
A11Y      H1, alt text for key images, decorative layers, reading order   (key pages)
SHARE     share-image crop or 1200×630 asset, SEO title                    (landing pages)
PRESET    block/scene preset this should become                            (repeated patterns)
OPEN      questions, unverified features, fictional data
```

Then 2–4 sentences of prose: the story job of this spread and the one thing the
builder must not get wrong. Keep the whole card under ~120 words; long specs
(keyframe tables, motion specs) go in a separate "Motion spec" frame that the
notes point to.

## Rules for the content

- Use Maglr vocabulary, not web vocabulary: *spread/page, scene, popup scene,
  expand / longread, freeform, grid (stack), row, column, grid slider, tab menu,
  accordion, Brand surface, text style name*. A builder must be able to find each
  word in the editor.
- Name the **surface** first (`base`, `base-2`, `inverse`, `accent`, `accent-2`,
  `on_image`, `card`) — it decides background, text and button colors in Maglr.
- One line per interaction: trigger → Maglr link type (scene, popup, expand,
  scrollTo, externalUrl, postMessage, download, tel:/mailto:).
- Mark anything that relies on a feature you are not sure exists as
  `OPEN: verify …` instead of presenting it as fact. Mark features that are
  not on every account, publish-only or freeform-only explicitly.
- Say what is fictional (numbers, names, AI photos) so nobody publishes it as real.
- Mobile is never "same as desktop": state the order, what is hidden and how
  media crops.
- Do not repeat what the frames already show (colors, copy); explain the
  behavior the static frame cannot show.

## Example (spread 04)

```
04 · LOCATION — accent (delta)
FORMAT    normal · grid · 100vh
SCENES    4 horizontal scenes (Road / Water / Rail / Air), Tab chips = scene links
LAYOUT    12 col: map 7 | list 5 → phone: map on top at 58 %, list 3 rows
MEDIA     map = one SVG per scene (schematic, not to scale), no map tiles
INTERACT  Tab chip → scene link (active chip styled per scene)
MOTION    route line draws on scene enter (fade-in-timeline 0.5 s)
MOBILE    list shortens to 3 rows; chips scroll horizontally
OPEN      fonts not verified against the account
```
Each scene swaps the travel rows and highlights its own line on the map; road
lines in the heading color, barge and rail dashed. The stats layout must stay
identical across scenes so the switch reads as a toggle.

## Figma comments vs. the card

The card is the canonical place. If you also leave a Figma comment (pinned on
the frame), keep it to one line that points at the card or asks a decision
("Pick A or B for the cover — see Build notes"). Never put build instructions
only in a comment: comments do not travel with duplicated sections.
