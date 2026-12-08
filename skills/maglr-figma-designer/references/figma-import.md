# Drawing for the Figma → Maglr import

## Getting the plugin

The **Figma to Maglr** plugin is in the Figma Community:
https://www.figma.com/community/plugin/1504468368944615271. Install it once per
Figma account (open the page and add it to your account); it then sits under
**Plugins** in every Figma file. From the Maglr editor the same page opens via
the **M** menu (top left) › **Import from Figma** › **Install app in Figma**.
The plugin needs only a Figma account and runs in the Figma desktop app and in
the browser; pasting into Maglr needs an editor with the Figma import. Help:
https://help.maglr.com/en/article/figma-plugin-1r6olfk/.

To copy: select frames or a section in Figma, run the plugin (Plugins › Figma
to Maglr, or Run last plugin), press a copy button, then paste in the Maglr
editor (Cmd+V / Ctrl+V).

An agent cannot run the plugin itself: it reads and checks the file through the
Figma MCP server (`scripts/design-checks.js`), and a person runs the plugin to
copy.

## Using the plugin

The "Figma to Maglr" plugin has two tabs. **Copy to Maglr** copies a
selection: **Copy as individual elements** or **Copy frames as scenes**;
pasting in the editor rebuilds it. Native Figma paste is refused. Select one or
more frames or a whole section; the plugin prepares the copy as soon as the
selection changes, then the buttons light up. It warns about selected layers
with an export setting (copied as one image, their layers dropped) and lists
the layers it keeps as images. The current plugin exports text styles and color
variables, so they come along with the paste; an export from an older version
lacks them, and texts and colors then arrive as loose values.

**Check design** (the second tab, and `scripts/design-checks.js` for agents)
runs the rules below that can be checked by machine. Warnings come first: Maglr
builds those differently from the drawing, fix them before copying. Notes
follow and are optional. Each kind of finding is listed once with what happens
and the fix, then its layers; a click selects the layer. Notes that are meant
to stay:
- **Frame left out** on a Build notes card or a label: that is how they stay
  out of the import. Never give them a `/ Desktop` suffix.
- **Export setting** on a logo or illustration you want as one image.
- **Layer only on desktop / mobile**: fine when the two breakpoints are
  different designs (see "Desktop and mobile layers" below).
- **Scene without a mobile frame** appears only in a section where other scenes
  have a mobile frame; a desktop-only page gets no such note.

## File structure the importer reads

- **One Figma Section per Maglr page (spread).** Copy frames as scenes unfolds a
  section into its frames, top→bottom, left→right.
- Frames named **`<NN Scene name> / Desktop`** and **`<NN Scene name> / Mobile`**
  (also `- Mobile`, `(mobile)`, `phone`). Desktop and mobile pair by the name
  without suffix (case and spaces aside); one desktop and one mobile frame left
  over pair with each other. Inside a section **a frame without suffix is
  skipped** — so Build notes frames and labels are left out automatically.
- **Loose frames** (selected without their section) need no suffix: a frame
  up to 600 px wide counts as mobile, a wider one as desktop, but only when the
  selection holds both; a single loose frame is a desktop scene.
- State notes after the breakpoint (`15 Chart / Mobile · end state`) → only the
  first state is imported.
- Several scenes in one spread: `07 Photo tour · scene 2 / 7 / Desktop`. Scene
  label = the shared base name.
- Expand/longread frames: `02 Introduction · expand / Desktop` (tall frame).
- Popup scenes: `08 Equipment · popup / Desktop`; several popups in one spread
  get their own name after it: `08 Equipment · popup Mini excavator / Desktop`.
- Sticky scene (controls or a menu over every scene): `08 Equipment · sticky / Desktop`,
  drawn as the **first** frame of the section. See "Popup and sticky scenes" below.

## Popup and sticky scenes

Both are regular grid (stack) scenes with a scene type. Draw them as frames of
the viewport size (1440 × 760/900 desktop, 390 × 844 phone), like any scene.

**Popup** (opens over the page from an Open popup link):

- The **frame is the viewport**; its fill is the **scrim** only: no fill
  (transparent popup), one color such as black at 60 %, or a gradient. Do not paint the
  page behind it into the frame: the popup opens over whatever page the reader
  is on. To keep that context visible in Figma, put it in a **hidden** bottom
  layer named `Preview backdrop`: a popup imports only its panel, so the
  backdrop stays out. (Elsewhere a hidden layer is imported, hidden.)
- The frame holds **one** visible child, the panel itself (any name; `Popup
  panel` is a good habit, not required). Its fill,
  padding, radius and content become the popup's root grid container, built
  like any section (auto layout, text styles, Fill/Hug).
- Size and place come from where the panel sits in the frame:
  - alignment of the frame → one of 9 positions (right-aligned, top = top right;
    right + full height = Right);
  - panel as tall as the frame → height **Fill**; Hug → **Auto**; fixed → **Fixed**;
  - panel width → preset Custom with the exact pixel width (480 / 720 / 960
    are not mapped to S / M / L); as wide as the frame → **Full**;
  - a margin between panel and frame edge → the popup's outer margin (gutter 32).
  The phone frame decides the phone popup (often a full screen or a bottom sheet).
- **Close**: Maglr adds its own close button (40 px, top right, inset 20). Leave
  room for it and do not draw your own close icon; a text link such as
  "Close ×" may stay, its Close popup action goes in the Build notes.
- Previous / next between popups ("← Power pack", "Core drill →") are Open popup
  links, written in the Build notes. A popup cannot be a Go to scene target.

**Sticky** (the page's first scene, fixed while the other scenes move under it):

- Use it for everything that must stay over all scenes of a page: carousel
  controls (arrows, dots, a progress bar), a page menu or chapter bar, a fixed
  logo or CTA. In a **carousel** the sticky scene stays put while the scenes
  switch under it; in a scrollpage it stays while the scenes scroll over it.
- Draw it as the **first frame** of the section, the size of the viewport,
  **without fill** (transparent), with only the persistent controls placed
  where they appear; the scene frames after it leave that space free.
- What changes per scene (a running head "1 / 4", the active tab) stays in the
  scene frames. A control in the sticky scene can show the current scene through
  the Go to scene link's "show hover state while scene is active" (desktop only).
- A sticky scene cannot be a Go to scene target; there is only one per page.

**How the import reads them:** `· popup` is read when the paste builds Grid
pages or Auto layout (not Freeform): the scene becomes a popup, the frame fill its scrim (a
photo under it is dropped with a notice), the panel's content its root, and the
panel's place in the frame its position and size (preset Custom) on desktop and
phone; Maglr adds its close button. A popup frame with more than one visible
layer imports as a page. `· sticky` is read too: the frame becomes the page's
first scene with type Sticky, transparent without a fill (a page that already
has a sticky scene keeps the new one regular). Links on its controls (Go to
scene Previous / Next) are added in Maglr.

## Grid page or freeform?

On paste Maglr opens **Import Figma scenes**: per scene Desktop and Mobile
thumbnails, a mode **Freeform / Grid / Auto Layout**, a checkbox "Import text
styles and colors", and a "Changed in Figma" block (Update / Keep) for scenes
pasted before. On an account without the grid editor the paste is Freeform
only, without styles and colors. A frame becomes a **grid page** when it is:
1. a **vertical auto layout** frame of section frames (itemSpacing = row gap,
   padding = page padding), or
2. a frame whose visible children are all auto layout frames without overlap, or
3. a **cover**: a frame with a COLUMNS layout grid, full-size bottom layer(s) as
   backdrop and content in rows/columns on the grid, or
4. an auto layout frame over absolutely positioned full-size layers (hero on a
   photo) → one section with that backdrop as background;
5. an auto layout frame that paints a photo as its **own** fill (image, shades
   over it) → one section with that photo as background image and the shades as
   its overlay.

Everything else stays freeform. A frame no taller than wide → scene Full
(100vh); taller → Auto. A vertical page's Center / Bottom / Space between maps
onto the grid root's vertical alignment, desktop and mobile separately.

## Construction rules

- **Lines are container borders.** Draw every rule or hairline as a stroke
  on the frame it belongs to (per side: top only, bottom only), bound to the
  Brand border color, never as a separate line or thin rectangle. In Maglr the
  builder sets it as the container's border (per side), so it stays with the
  block when it reflows.
- Put a **COLUMNS layout grid** on page frames: desktop 12 columns (content 1100
  or 900 wide, ≥20 px margins, centered) or stretch; mobile 6 columns with
  **Figma Gutter 24, Margin 25** on a 390 frame (columns ≈ 36.7 px). Naming
  differs: Maglr's mobile grid is "column gap 24, gutter 1", and Maglr's outer
  margin = gutter + gap = 25; in Figma "gutter" is the gap between columns. The first
  visible column grid becomes the root grid; sections snap to the columns they
  cover; side padding on column lines becomes the row's content band.
- Use **auto layout** for every related group. Fill → stretch, Hug → auto,
  Fixed → fixed. Absolute-positioned children → free-positioned elements.
  Figma's GRID auto layout is not read — use horizontal/vertical. **Wrap** is
  read (counter-axis spacing becomes the row gap); empty spacer frames fold
  into gap or padding.
- **Grid list**: on desktop one line of equal tiles filling the row, on the
  phone a wrapping auto layout of equal tiles (two or more per line) imports
  as a Grid list. Unequal tiles do not.
- **Content on the columns.** A row's children only become grid columns
  (and stay on them at every page width) when the import can read their
  columns; anything else stays an autolayout row — fine, but not on the grid:
  - give a full-width section the grid margin as side padding (it becomes
    the row's content band);
  - in a row of blocks side by side, either put every block's edges on
    column lines (±2 px: use the **grid gutter as the gap**, 24 px, not 48),
    or make the blocks **Fill** with equal widths — two, three, four or six
    of them over 12 columns become equal column spans (the gap becomes the
    gutter);
  - a row inside a vertical section (cards under a heading) gets its columns
    too, when it is as wide as the section's band and the section is
    **left-aligned** (a centered section keeps its centering as autolayout);
  - a Hug item beside a Fill item (a chapter number beside a heading) only
    lands on the grid when the Hug item's width plus the gap ends on a column
    line; centered single columns (760 px in a 12-column page) stay a
    fixed-width autolayout block.
- A bare Hug frame around one layer is dropped; a frame around one vector
  (icon) becomes one vector, and a group of vectors in one color (a logo mark,
  a line drawing) becomes one vector too. A multi-color logo stays loose paths:
  give it an SVG export setting to keep it one element.
- **Backdrop + shade** are found by geometry, not by name: full-size bottom
  layers. One image/color/gradient + **one** shade layer over it. Several shades
  blend only if they are colors or same-angle linear gradients; otherwise the
  darkest wins and the rest is dropped.
- **Desktop and mobile layers.** The import pairs the layers of a scene's two
  frames by name path: under matching parents, a layer pairs with the mobile
  layer of the same name and kind (text ↔ text), the nth of several same-named
  siblings with the nth. A paired layer is one element with a mobile layout,
  edited once. An unpaired layer stays a separate element, hidden on the other
  breakpoint, so both still look as drawn. Pairing is optional: use the same
  names and nesting where you want one element, and draw freely where the
  phone design differs. It forgives one kind of drift: under matching parents,
  two layers pair when each is the only one of its kind on its side, whatever
  their names. A layer moved into another group does not pair, even with a
  unique name. For a popup only the panels' content pairs.
- **Illustrations and logos**: give the layer an **SVG export setting** → it
  imports as one image (SVG preferred, then PNG, JPG). For drawings that should
  animate, split each animated part into its own layer with its own export
  setting. Photos stay image fills (FILL → cover, FIT/CROP → contain).
- Rectangles with an image fill become images; an extra solid fill on top
  becomes the image overlay color; desaturate → black-and-white.
- Text: font, size, weight, line height, letter spacing, paragraph spacing,
  indent, UPPERCASE (other cases ignored), lists, alignment, per-range styles,
  http(s)/mailto links. Use account fonts only.
- Colors via **COLOR variables** (become project swatches); text styles named
  `Desktop/X` + `Mobile/X` (become one project style X). Number variables and
  paint styles are not imported.
- **Heading vs richtext by style name**: a name with the whole word Heading,
  Subheading (or Sub-heading), Title or Display → heading element, also
  without a Brand; anything else → richtext; a Brand standard style with the
  same name (full name or the last `/` segment) wins (see brand-style.md §4).
  Name a display role `Heading Display`, never plain `Display`.
- **Buttons** import as Maglr buttons: a small auto layout frame, component or
  instance with one single-line label and at most one small icon, a solid
  fill or stroke, and `button`, `btn` or `cta` as a word in its name — or a
  label in the `Button` text style (a ghost button only that way). Its
  Variant / Type / Style property picks the Brand button type; an Open link
  interaction or a link over the whole label becomes its link. An arrow glyph
  next to the label (→ ↘ ↓ ↙ ← ↖ ↑ ↗) becomes an SVG icon, and a painted frame
  with such an arrow and an on-click interaction counts as a button without
  "button" in its name. `chip`, `tag`, `badge`, `toggle` stay frames.

## What is lost — design around it

- **Prototype interactions** are not imported, except a button's Open link.
  Scene links, popups and expands are made in Maglr — describe them in the
  Build notes.
- Components become plain groups/rows (no symbol link).
- Freeform scene background: only a solid frame fill.
- Effects that do import: text drop shadow, layer blur, background blur,
  blend modes (linear dodge → plus-lighter), image-fill opacity.
- Only the last drop shadow and last inner shadow; one stroke (the top one);
  gradient stroke → first color; image strokes and non-desaturate image filters
  dropped; diamond gradient → radial; angular → conic.
- Frame **clip content** is not read — clipping only via masks (image, vector,
  text or group outlines; text/group masks need a current plugin export, an
  older export imports them hidden with a warning). Exception: a plain clipping
  frame (no fill, stroke, effect, radius or rotation) around one Fill photo
  becomes a cropped backdrop with a focal point. Masks Maglr cannot draw
  are copied as a PNG of that part (the plugin lists them before copying). Nested/stacked/blurred masks do not
  render well — use one mask level.
- Rotation only survives on freeform.
- Big frames with many full-resolution images make huge payloads (the plugin
  sends images as base64): downscale photos to ~2× display size.

## Never

- Do not flatten a composition into one image to make it import — layers must
  stay editable in Maglr.
- Do not draw the viewer's own controls (menu, bag, page counter) into the
  design; if you show them for reference, put them on a locked layer named
  "Viewer chrome · reference only" and delete or hide it before import.
