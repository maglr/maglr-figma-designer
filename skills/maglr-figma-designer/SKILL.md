---
name: maglr-figma-designer
description: Design Maglr publications in Figma so they land well in Maglr. Covers choosing the format (slide publication, vertical swipe, longread, micro content, stacked navigation, presentations), the scene setup (grid vs freeform, popup and sticky scenes, carousels, expand), a Brand-ready foundation (surfaces, text styles, account fonts), viewer chrome and safe zones, motion (timeline, scroll, scrub, keyframes, sticky), components (video, Lottie, counters/gauges, charts, tables, forms, 3D, SVG) and import-friendly frame construction, plus the "Build notes" card next to every spread. Use when drawing, storyboarding, reviewing or annotating pages, spreads, brand concepts or demos in Figma meant for Maglr, or when asked "how would this work in Maglr", "maak een pagina/spread/brochure/jaarverslag in Figma", "teken de spreads", "build notes", "bouwnotities".
---

# Designing Maglr pages in Figma

Figma stays free: invent compositions, push the art direction. This skill makes
sure what you draw is **already prepared for Maglr** — the right format, a
scene structure Maglr has, layers that import cleanly, chrome kept clear — and
that every spread carries **Build notes** saying exactly how it comes to life in
Maglr. When an idea needs something Maglr cannot do, draw it anyway if it is
worth it, and say so in the notes (`OPEN: needs …`) instead of hiding it.

Finished Figma pages come into Maglr through the **Figma to Maglr** plugin
(install it once per Figma account from the Figma Community:
https://www.figma.com/community/plugin/1504468368944615271; how it works:
`references/figma-import.md`). When the Maglr MCP server is connected, its
schema tool is the live contract for anything this skill describes; when it
says otherwise, it wins.

This skill works for any agent or person. It assumes no particular AI tool:
an agent reads and draws in Figma through whatever Figma access it has (for
example the Figma MCP server), and a person simply follows the same rules.

## Start from the Publication Kit

If you have access to it, the **Maglr Publication Kit** (Figma file
`cwJmWzxKA8encJna2XoYz7`; ask your Maglr contact for access) holds a neutral
house style (Palette + Brand surfaces + Measures variables, Desktop/Mobile text
styles, Button / Swipe sign / Card shape / Media components) and import-ready
templates for slide publications, stack longreads and vertical swipes, each with
Build notes, plus a Concepts page. Duplicate it or copy its sections before
drawing from scratch; section ids are in `references/publication-kit.md`.

## Workflow

1. **Brief → format.** Pick the publication format from the story (table
   below; detail in `references/formats-and-viewer.md` §0). Say why in one line.
2. **Storyboard.** One line per spread: number, title, job, surface, depth
   (none / scenes / expand / popup). Alternate surfaces, keep one job per spread.
3. **Brand foundation** in the same file (`references/brand-style.md`): primitives
   + "Brand surfaces" variable collection, `Desktop/…` + `Mobile/…` text styles
   with Maglr names, account fonts only, logo, components, surface specimens.
4. **Spreads.** One Figma Section per Maglr page; frames
   `NN Title / Desktop` + `NN Title / Mobile` (+ scene and expand frames), a
   **Build notes** card next to each pair (`references/build-notes.md`).
5. **Check** against the checklist at the bottom, then review screenshots of
   every frame. Run the design checks on each section: in the plugin, select
   the section and press **Check design**; as an agent with the Figma MCP
   server, run `scripts/design-checks.js` with its `use_figma` tool (see
   below). Resolve every warning you did not intend; notes are optional, and
   some are meant to stay (`references/figma-import.md`).

## Design checks for agents

`scripts/design-checks.js` is the plugin's own Check design, as one script for
the Figma MCP server's `use_figma` tool. Replace `const TARGET_NODE_IDS = [];`
with the ids of the sections to check (one page per run), pass the whole file
as `code`, and read the JSON it returns: `counts` per severity and `findings`,
each with `nodeId`, `nodeName`, `path`, `rule` (and its `title`), `severity` (`warning`: Maglr
builds it differently from the drawing; `info`: worth knowing), `message` and
`fix`. At most 20 findings per rule come back; `omitted` counts the rest. The
script only reads the file. Fix the warnings, run it again, and mention the
notes you leave as they are in the Build notes. Do not "fix" notes that are
meant to stay: `frame-skipped` on a Build notes card (never give it a
breakpoint suffix), `export-setting` on a logo or illustration. The
layer-pairing notes (`layer-only-on-desktop`, `layer-only-on-mobile`,
`layers-not-paired`) are optional: both breakpoints still look as drawn;
pairing only makes a layer one element that is edited once. Without `use_figma`, ask the
person to run Check design in the plugin and share what it lists.

## Choosing the format

| Story | Format | Spread rule |
|---|---|---|
| Insta-like short story, demo, lookbook, brochure on the phone | **Vertical swipe** | every page fits **one fullscreen screen**, especially on mobile; image + short info; depth via tap-through scenes or **Expand** longreads |
| Classic magazine, report, brochure; mix of long and short | **Slide publication** | pages horizontal; fullscreen, hero + longread, carousel pages mixed |
| Presentation (Presenter app) | **Slide publication** | fullscreen slides, swiped horizontally |
| One campaign / article | **Single longread** | one page, cut into scenes for rhythm and transitions |
| Single page(s) without any interface, embeds | **Micro content** | design all navigation yourself; page links fade |
| Overview → topics (annual report hub) | **Stacked navigation** | start page = grid longread that reads as the summary (one thread through all chapters, composed with overlap); topic pages open over it, overview still peeks on the left, they end with "back to the overview" |

## Choosing the scene setup (per spread)

- **Grid (stack) scene** by default: responsive, Brand-styled, editable in
  Build. **Freeform** for art-directed layering, rotation, masks, keyframes,
  scroll paths, 3D, hotspots on a drawing. → `references/grid-and-layout.md`
- **Several scenes in one page** for toggles, tabs, tap-throughs, photo tours
  (Go to scene links). In vertical swipe: Carousel with the **direct**
  transition only.
- **Expand** (vertical swipe) or **popup scene** (scrollable, Left / Right /
  Center / Long / Bottom / Full) for depth: frame `· popup`, fill = scrim only,
  one panel child (e.g. `Popup panel`). Hidden groups + show/hide only for small tooltips on
  freeform.
- **Sticky scene** (first scene, transparent over the rest) for everything that
  stays over every scene: menus, chapter bars, **carousel controls** (arrows,
  dots, progress). Frame `· sticky`, drawn first, no fill. **Sticky elements**
  inside longreads (grid or freeform). Drawing rules for both:
  `references/figma-import.md` → "Popup and sticky scenes".
- Motion: timeline on fullscreen, viewport/scroll/scrub on longpages;
  keyframes freeform only. → `references/motion.md`

## Frame sizes (draw at these)

| Use | Desktop frame | Mobile frame |
|---|---|---|
| Grid page / vertical swipe card | 1440 × 900 (12-col grid, content 1100 or full width, margin ≥ 20) | 390 × 844 or 375 × 812 (6-col grid) |
| Freeform fullscreen | 1380 × 820, safe zone 1200 × 700 — or a bleed canvas (e.g. 1920 × 1080 with a 1440 × 810 safe zone) | 375 / 390 / 400 / 440 wide; phone height ≤ ~2.17 × width stays fullscreen |
| Longread / expand | 1440 wide, any height | 390 wide, any height |

The safe zone always shows; the bleed around it shows on wider/taller screens.
Put essentials in the safe zone, let photos and moving things run into the bleed.

## Hard rules

- **The interface carries the logo and navigation.** Draw the brand logo only on
  the publication's **cover** (first page), not on every page — the viewer
  interface shows the logo on every page. Never draw your own menu, page
  counter, share or bag.
- **Viewer chrome stays clear** (vertical swipe overlaps the page on desktop and
  mobile; the other navigations mostly sit outside the page and rarely
  conflict): keep the top bar free (desktop top ~60 px, phone top ~50 px);
  desktop right ~120 px free (rail); phone bottom-right ~76 × 220 px free;
  carousel pages keep bottom-center ~70 px free (scene dots); phone top ~62 px
  under the iPhone status bar. Exact numbers: `references/formats-and-viewer.md` §4.
- **Fits the screen**: a vertical-swipe page's first viewport is the whole card;
  content below the fold is invisible until Expand.
- **Mobile type in vertical swipe**: headings keep their mobile size; to save
  room shrink only reading text, intros and quotes, per element.
- **Same spread count on desktop and phone** — size content for the phone; split
  a spread rather than cramming.
- **Account fonts only**; text styles named with Maglr style names.
- **Surfaces, not loose colors**: every section names its surface
  (base, base-2, inverse, accent, accent-2, on_image, card).
- **Editable, not flattened**: never bake a composition into one image; one
  backdrop + at most one shade per section; separate layers for anything that
  animates.
- **No prototype links as the only spec**: interactions go in the Build notes.
- **Fiction is labeled**: fictional names, numbers, AI photos say so.

## Reference files

| File | Read when |
|---|---|
| `references/formats-and-viewer.md` | choosing format, scenes/carousel/popups, safe zones, viewer chrome px |
| `references/grid-and-layout.md` | grid vs freeform, root grid, container modes (grid list, grid slider, tabs, bento), backgrounds, sticky, free position, mobile |
| `references/brand-style.md` | building the foundation: fonts, color roles, surfaces, text style names, density, corners |
| `references/motion.md` | any animation, scroll story, scrub video, parallax, transitions |
| `references/elements.md` | video, images, SVG, counters/gauges/bars, charts, tables, forms, Lottie, diagram, 3D, commerce |
| `references/interaction.md` | links, actions, depth mechanisms (scenes vs expand vs popup vs show/hide) |
| `references/typography-and-effects.md` | outlined/vertical/column text, highlights, lists, backdrop blur, blend modes, borders, translucent colors |
| `references/publication-output.md` | share image, SEO, favicon, languages, accessibility, PDF, personalization, content gate, presets, stock media, "not available" list |
| `references/figma-import.md` | constructing frames so the Figma → Maglr plugin rebuilds them well |
| `references/build-notes.md` | the card next to each spread: template, vocabulary, example |
| `references/patterns.md` | proven spread patterns, storyboard rhythm, review lessons |
| `references/publication-kit.md` | starting a new publication: the kit file, its foundation and every template section id |

## Not on every account (mark as OPEN in notes when you rely on them)

Some features are switched on per account. Check that they exist in your
editor before you design around them; if you cannot check, write
`OPEN: verify <feature>` in the Build notes: the grid editor (with the scene
settings panel, scroll effects and text animations), the advanced container
modes (masonry, bento, tab menu, accordion, stepper; Grid list and Grid slider
are always there), Expand, text wrap and linked text frames, 3D (beta), the
new chart editor with live data, Brand style v2 (logo roles, navigation
colors, visual language) and backgrounds clipped to the inner border edge.
Publish-only (not visible in the editor): all motion. Fixed backgrounds and Top / Center sticky are previewed in the editor;
check Bottom sticky in Preview. Desktop-only: hover, scene autoplay,
background audio. Not available: native map / quiz / hotspot element, Go to
state, 3D scroll camera, commerce product picker, RTL, lightbox, reader dark
mode (full list in `references/publication-output.md`). Use the current
plugin version: an export from an older version lacks text styles and color
variables.

## Checklist before handing over

- [ ] Format and scene setup chosen and stated per spread.
- [ ] Desktop + Mobile frame per scene, named `NN Title[ · scene n / N | · popup [name] | · sticky] / Desktop|Mobile`, in one Section per page; a sticky frame first.
- [ ] Popup frames: fill = scrim only (or none), one panel child, no own close icon; persistent controls over a carousel in the sticky scene, not repeated per scene.
- [ ] COLUMNS layout grid on page frames (12 / 6); spacing on the 4/8 scale.
- [ ] Side-by-side blocks on column lines (gap = grid gutter) or equal Fill blocks (2/3/4/6), sections with nested rows left-aligned — else they import as autolayout, not on the columns (`references/figma-import.md`).
- [ ] Text uses `Desktop/…` / `Mobile/…` styles with Maglr names and account fonts; colors from variables; surface mode set on every spread.
- [ ] Viewer chrome zones and safe zone respected on both frames.
- [ ] Each spread fits one screen on the phone (vertical swipe); depth via scenes, expand or popup.
- [ ] Separate layers for animated parts; SVG export settings on locked illustrations and multi-color logos; photos ~2× display size.
- [ ] Same layer names and nesting on desktop and mobile where a layer should be one element (optional; see `references/figma-import.md`).
- [ ] Check design shows no warnings; the notes left are intended and named in the Build notes.
- [ ] Build notes card next to every spread (surface, format, scenes, layout, interactions, motion, mobile, assets, open questions).
- [ ] Fictional content and AI images labeled.
