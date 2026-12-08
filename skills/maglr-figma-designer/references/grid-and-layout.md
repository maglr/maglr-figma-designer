# Grid (stack) and freeform layout — what Maglr can lay out

Two ways to build a scene. Decide per scene, and write the choice in the Build
notes (`FORMAT … · grid` or `… · freeform`).

## Grid or freeform?

| Choose **grid** (stack scene) when | Choose **freeform** when |
|---|---|
| Content is a vertical sequence of bands: article, longread, landing page, stat grid, list | The scene is an art-directed poster/slide with overlapping layers |
| It must reflow; mobile follows desktop with small overrides | Exact pixel placement per device matters and you draw mobile separately |
| It is built from Brand text styles and surfaces and should stay editable in guided Build | Elements rotate (grid children cannot rotate), are collaged, masked or cut out |
| Backgrounds run edge to edge with content on a shared column grid | Keyframe motion, scroll paths, 3D, hotspots placed on a drawing |

Default to grid. Do not choose freeform only to add a fade or slide — those
work in grid too. A freeform scene can still contain grid blocks (an auto layout
frame imports as a grid block on the canvas).

## Grid scenes

**Height.** A grid scene is always a long page that grows with content. Its
minimum height is one of **Auto (10vh) / Half (50vh) / Full (100vh) / Large
(150vh)**. A viewport hero = scene Full + first row "Stretch". Rows can also be
Half (50vh) or Full (100vh) on their own.

**Root grid.** Desktop 12 columns, mobile 6 columns, default gap 20. Presets:

| Preset | Columns | Content max width | Min side margin |
|---|---|---|---|
| Large | 12 | 1100 px | 20 |
| Small | 12 | 900 px | 20 |
| Full width | 12 | page width | 0 |

Blank grid scenes use column gap 24 / row gap 32 on desktop, 16 / 16 on mobile.
Mobile ignores the max width but keeps the side margins.

**Mobile grid in Figma.** Maglr mobile: 6 columns, column gap
24, gutter 1; the outer margin is gutter + gap = 25 per side, so columns are
≈ 36.7 px on a 390 frame and the content band is 340. Figma names it differently
("gutter" = gap between columns): set the layout grid on every Mobile frame to
**Columns 6, Gutter 24, Margin 25**, and put 25 px side padding on full-width
rows. The desktop grid is unchanged.

Beyond the presets the grid width is free: **Full**, **Max width** (px or %),
or **Fixed gutter**; plus minimum side gutter, alignment **Left / Center /
Right** (left-aligned editorial grids are fine) and a separate mobile override.
State the value in the notes.

**Tree.** Root stack → rows (horizontal bands) → columns → leaves (text, image,
button…). Leaves may sit on the root directly. A row's background fills its full
width while its **content band** can be: Full row, Content area, Bleed left,
Bleed right, or Custom columns. That is how a full-bleed photo band keeps its
text on the grid — draw it that way.

**Width of a root row:** Full / Content / Medium / Small.

**Container modes** (how a row arranges its children):

| Mode (UI) | Reader sees | Notes |
|---|---|---|
| Page grid | children on the page's column lines | default |
| Custom grid | own column template (12 / 6) | breaks the inherited grid |
| Auto Layout | flexbox: horizontal or vertical, wrap, gaps, alignment, space-between | = Figma auto layout |
| Grid list (was Card list) | wrapping cards in N columns; own column count on mobile (empty = one card per line) | |
| Grid slider (was Card slider) | horizontal scroll-snap row, optional arrows, dots, scrollbar | |
| Masonry grid | 1–12 columns, 1 on mobile | not on every account |
| Bento grid | cards on an x/y/w/h grid, 1 column on mobile | not on every account |
| Tab menu / Accordion / Stepper | panels with labels (label = column layer name) | not on every account |

**Component modes in detail** (what you can draw for):
- Items are called Card / Slide / Tile / Tab / Section / Step; every
  collection shares one set of item controls.
- **Grid list**: card columns, **min card width**, card width, Card fit
  Auto-fill / Auto-fit, row height Auto/Minimum (longer content grows the
  row), last-row alignment. Specify the minimum card width, not only "3
  columns". On the phone only the column count changes (Columns on the mobile
  layer, 1–64; empty = one card per line); min width, fit and row height stay
  desktop-only.
- **Grid slider**: card width 25/50/75/100 % or px, snap Start/Center (peeking
  or centered cards), optional scrollbar (thickness, track/thumb colors),
  arrows (sides or bottom, size, background, rounding, hover), pagination dots.
  Design arrows/dots/scrollbar once as a spec. A slider can add a blank slide.
- **Tab menu**: tab position Top / Bottom / Left / Right, alignment Start /
  Center / End / Stretch, overflow Wrap / Scroll, indicator **Underline / Pill /
  Segmented / Plain**, tab gap, content gap; appearance of bar, tabs and
  indicator in states Default / Hover / Active / Disabled. Draw the indicator
  style and all four states.
- **Accordion**: One at a time / Allow multiple. **Stepper**: Any step / Forward
  only, Previous/Next.
- Per panel: **Badge** ("New"), Disabled, Open by default, Anchor ID. Panel
  labels = column layer names. Panel icons are not rendered yet.

**Column fit.** A column can leave the row's stretch: Autofit or Fixed height,
aligned top/middle/bottom + a margin — an offset column needs no spacer.

**Vertical alignment.** Grid containers, direct rows and columns share one
control: Top / Center / Bottom / Between / Around. A vertical auto layout
fills its height for Between / Around.

**Vertical rows.** A row set to vertical has no column lock: its columns
stack, each keeping its own page-column span (staggered layouts such as chat
bubbles). A phone layer switched to vertical stays locked (full width).

**Mobile mirror/reverse.** "Reverse vertical order of rows", "Reverse
horizontal order of children", "Columns mirrored" — "image first on the phone"
for alternating rows is one toggle.

**Sizes.** Height: Autofit (images/video: Ratio), Fixed, Stretch, Half, Full.
Width in a Stacked row: hug, fixed, fill. Buttons/headings can be "Fit content"
with start/center/end alignment. Figma Fill/Hug/Fixed map 1:1.

**Spacing scale.** Stops none, xs, s, s+, m, m+, l, l+, xl, xl+, 2xl, 3xl, huge =
0/4/8/12/16/24/32/48/64/80/96/128/160 px. The Brand density remaps the core
stops: compact (4/8/12/20/32), normal (4/8/16/32/64), airy (8/16/24/48/80).
Draw padding and gaps on these values so they bind to tokens.

**Radius scale** none/xs/s/m/l/xl/full = 0/2/4/8/12/20/pill; borders 0/1/2/4.

**Backgrounds** (root, row, column): Transparent, Color (incl. linear/radial/
conic gradient), Image (cover / fit / stretch / custom, focal point), Video,
Slideshow (auto-playing fade, no navigation). One **overlay** per media
background: Plain, Darken 30 %, Darken 60 %, Fade to bottom, Brand tint,
Lighten. Image, video and slideshow backgrounds can be **Scroll / Fixed
(parallax)**, with a mobile override; the editor shows a clipped preview, and
it works on iOS.
Backgrounds can **extend/bleed** past their container (signed px per side) and a
row can **overlap** the previous one (negative top margin).

**Sticky.** Any child can stick on scroll (edge Top / Center / Bottom + offset)
under Page grid, Custom grid or Auto Layout parents (not inside grid list/slider,
bento, tabs, accordion, stepper). The editor canvas simulates Top and Center
sticky; verify Bottom in Preview.

**Free position.** A child can leave the flow (Figma "absolute position"):
anchored to its box or the container, x/y in px or %. Use for a dimension line
on a photo, a badge on a card, a close button.

**Mobile.** One tree for both layouts. Mobile can change: visibility, order,
flow direction, container mode, column spans, padding, gaps, bleed, background
crop/focal point, text size/color. It cannot add structure that desktop does not
have (mobile-only layers exist but are hidden on desktop). Rows with >2 columns
stack on mobile automatically; put the column that should come first on mobile
first in the layer order.

**Editorial grid (composed, not boxed).** A grid page does not have to read
as a stack of framed bands; an overview where every block sits in its own
box reads like a generic website. Use the grid's own overlap tools:
- **Column background bleed**: a photo column runs under the card next to it
  (e.g. bleed left 170 to the page edge, right 120 under the card).
- **Free position**: big numbers, quote marks, second photos and link tags
  that sit across a photo edge.
- **Column offset** (column fit + top margin): staggered portraits, figures
  and collages without spacer rows.
- **Row overlap** (negative top margin): cards over the previous photo row.
Labels stay straight because grid cannot rotate. A tilted, collaged version
belongs in freeform.

**Connecting lines in grid must be straight.** Row heights flex, so a curved
or diagonal SVG drawn for one row height breaks or distorts. A thread through
a grid page is a **straight line on free position with top 0 / bottom 0**
(per row, bottom layer) that stretches with the row. Rows abut, so it reads
as one line. Add stops on it with a short horizontal branch (free position
inside the marker row, so they move with the flow). A horizontal rail uses
left/right stretch. Photos that bleed over the line hide it ("runs under").
Curves, scroll-drawn paths and keyframed lines are freeform-only. Fallback:
a narrow column background in the margin, or a row border.

**Cannot in grid:** rotation, keyframes/scroll paths, 3D (3D lives on freeform).

## Freeform scenes

- Canvas = the Figma frame size on import. Maglr's default is 1380 × 820 with a
  safe zone of 1200 × 700. Page type: **fullscreen** (frame wider than tall) or
  **longpage** (taller than wide).
- **Safe zone**: the part that is always visible. Maglr scales the safe zone to
  fit the window and shows the rest of the canvas up to the window edge (zoom
  mode). So design a canvas with **bleed** around a safe zone, for example a
  1920 × 1080 canvas with a 1440 × 810 safe zone (bleed 240 left/right, 135
  top/bottom); phone 390 × 844 canvas with a 390 × 667 safe zone at y 88.
  Essential copy and controls inside the safe zone; photos, sky, water,
  vehicles entering the scene run into the bleed.
- Mobile layout widths are presets 375 / 400 / 440. Every element needs its own
  mobile placement; an element missing in the Mobile frame is hidden on mobile.
- Elements can be pinned to screen edges ("float anchors") so a logo or button
  follows the window corner outside the safe zone.
- The scene background takes only a **solid** frame fill from Figma; put
  photos/gradients in as layers.
- Freeform supports rotation, masks (image/vector), keyframes and scroll
  paths, 3D scenes, hotspots on a drawing. (Backdrop blur and shadows work on
  any element; blend modes blend within a group or mask in freeform, and in
  grid only headings and rich text blend, over a background or a lower layer
  in the same grid container — see typography-and-effects.md.)

## Popup scenes

A scene can be a popup over the current scene. Panel presets: left, right,
center, Long (regular), bottom, full, custom; 9 positions (default middle),
sizes S / M / L / Full, 32 px gutter. Managed close button (40 px, 9 anchors,
default top right). Typical: desktop card next to a hotspot, phone bottom
sheet. Popups open with a popup link.
