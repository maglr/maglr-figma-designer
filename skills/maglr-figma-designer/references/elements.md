# Elements and components — what you can put on a page

The Add drawer: **Elements** — Heading, Text, Shape, Image, Video, Slideshow,
Button, Button + popup · **Numbers** — Chart, Counter, Gauge, Bar, Table ·
**Specials** — Embed, Grid container, Lottie animation, Scroll Indicator, Form,
Breadcrumb/Sitemap, Diagram, Audio, Image button, Before/after slider · plus
vectors (Figma import / vector tools) and 3D (not on every account).

**No native** map, quiz/poll, image-hotspot or carousel-of-cards widget beyond
what is listed. Maps = drawn SVG (or an Embed iframe); quiz = scenes + buttons
(or a Form); hotspots = free-positioned buttons with a popup/scene link.

## Text and buttons

- **Heading** (H1–H6 level), **Text** (rich text: lists, links, drop cap,
  optional scroll; text wrap around objects and linked frames on freeform,
  not on every account), **Button** (text + optional
  SVG icon left/right/top/bottom; monochrome icons follow the text color).
- Button hover colors (text, border, background). Brand buttons come in four
  shapes: filled, outline, ghost, icon — design buttons as one of these.
- Use Brand text style names (see brand-style.md). Fonts from the account.

## Images

- Upload gif/jpg/png/svg/webp ≤ 10 MB; scaled to fit 5760 × 3240. Export photos
  at ~2× display size (WebP/JPG), transparency as PNG/WebP.
- Fit: **Proportional** (box follows ratio), **Fill** (cover, focal point, zoom
  on grid), **Fit** (contain), **Stretch**, **Original** (+ repeat). Crop only on
  freeform. Overlay color, border, radius, opacity, mask (freeform), quality 2×.
- An uploaded **.svg is an image**, not an editable vector.
- Cut-outs (products, people): real transparent PNGs, soft shadow baked in if
  needed.
- **Image button**: image + hover image (two-state swap).

## Video and audio

- Video: upload mp4/webm ≤ 100 MB, or mp4/webm URL, or YouTube/Vimeo link.
  Poster image, subtitles (vtt/srt, uploads), quality for embeds.
  Playback: Autoplay (forces mute on mobile), Sound, Repeat, Controls, **Fill**
  (cover, background-video look), custom play button image, start at sec.
- Background video on a grid row = cover video behind text (+ one overlay).
- **Scrub video** (scroll scrubs frames): short, densely keyframed MP4.
- In Figma: draw the poster frame; name it clearly ("MEDIA · video poster");
  note duration, loop, sound in the Build notes.
- Audio: mp3/ogg/webm ≤ 5 MB, renders as a play/stop icon pair — design it as an
  icon toggle, there is no waveform.

## Slideshow

Images in one frame (same aspect ratio, one fit mode); Autoplay, Arrows, Dots,
Swipe, Repeat, **Ken Burns** zoom; transitions Fade / Slide / Zoom (+ more);
pace Calm / Normal / Fast. Grid rows can have a slideshow **background**.

## Vectors and SVG

- Native vectors: rectangle, oval, polygon, star, triangle, path; fill color /
  linear or radial gradient / image; one solid stroke (inside / center /
  outside, caps, joins, dashes); rounded corners. Conic gradients render (from
  Figma angular) but cannot be made in the panel.
- Keep editable art simple: one fill, one solid stroke, flatten booleans.
- **Locked illustrations** (maps, plans, logos, isometrics): SVG export setting
  → imports as one SVG image. Split into layers when parts must animate.
- Masks (image/vector, alpha) only on freeform pages.

## Numbers: counters, gauges, bars, charts, tables

- **Counter** (165 × 60): from → to value(s), decimals, separators, prefix/
  suffix text, "scrolling numbers", duration. **Gauge** (150 × 150, square):
  half / semi / full ring, rounding, ring widths and colors. **Bar** (300 × 60):
  horizontal/vertical, text position, background bar + indicator styles.
  All three: count up on appear or scrub, **steps** (target values a button can
  jump to), fill the cell width and keep their own height in a grid.
  → Draw the **final value**; Maglr animates up to it.
- **Chart**: Bar, Horizontal bar, Line (Area = filled line), Bar and line,
  Pie, Doughnut, Polar area, Radar. Data: typed/pasted, CSV/XLSX, a screenshot
  read by AI, a public link, or a secure Sheets/Excel/Notion/Airtable source
  (live data on the published page, new chart editor, not on every account —
  verify on publish);
  linked data has a "Keep up to date" switch (live on every view, falls back
  to the stored data). Title/subtitle, legend, data labels, reference lines
  (solid / dotted / dashed, thicker), rounded bars, hole size, a fractions
  checkbox on %, animate on appear. No height field: the chart takes its
  frame or grid size; a new chart's value axis fits its data. Colors are stored
  as hex — give an **ordered palette of up to six data colors** (Brand
  data1–data6). Long charts can scroll horizontally.
  For hand-drawn infographics prefer an SVG; use Chart when data must be real,
  interactive (tooltips, clickable legend) or updatable.
- **Table**: real HTML table; merge cells, header row/column, sticky header,
  horizontal scroll; layouts Basic, Clean, Zebra, Rounded, Grid, Report, Dark or
  **Brand theme**; on mobile can turn into **Cards** (needs one header row, no
  merged cells). Paste ≤ 1,000 rows / 100 columns.

## Forms and embeds

- **Form**: built in the Maglr form editor (or HubSpot, Pardot, Marketo,
  Mailchimp) and embedded as an iframe. Fields: title, text, divider, text
  input, text area, select, checkbox, multi-checkbox, radio, captcha, submit.
  Styling (fonts, colors, label top/left, borders square/underline/rounded,
  button square/rounded/pill) is set in the form editor, not by the Brand.
  After submit: message or redirect. Design one input style + one button style.
  Often a booking/contact **link** is the better choice.
- **Embed**: https iframe or HTML code; optional scroll inside.

## Other components

- **Lottie** (.json or .lottie; autostart, loop, controls; scrub-able). Never a
  GIF or video in its place.
- **Diagram**: timeline / organization / tree from an outline text
  (`- Label | description | tooltip`, `--` child), horizontal/vertical, line
  styles, node popups, animates on load.
- **Before/after slider**: two images of identical size, linear/circle/
  gradient/diagonal transition, handle styles, titles.
- **Scroll Indicator**: progress bar of the page or scene.
- **Breadcrumb / Sitemap**: path in nested (stacked) projects.

## 3D (freeform only, beta, not on every account)

- Presets: 3D Scene, 3D Panorama (2:1 equirectangular image), 3D Video
  (360° video, muted loop).
- Models: one **self-contained .glb** (≤ ~25 MB, Draco/Meshopt fine, no KTX2);
  primitives available. PBR metal/rough materials, named materials and clips;
  clips play once / repeat / ping-pong.
- Cameras (several; a switch flies, scene Transition duration default 1 s,
  0 = cut, max 5 s, reduced motion cuts), per camera "Reader movement" Orbit
  target or Look around, user controls rotate/pan/zoom, auto-rotate, limits.
  Link actions Start view / Next / Previous / Stop; model animations are link
  actions too.
- Environment presets (Apartment, City, Dawn, Forest, Lobby, Night, Park,
  Studio, Sunset, Warehouse); lights ambient/directional/point/spot, each with
  "Cast shadows"; post-processing presets (Minimal, Clean, Product, Cinematic,
  Toon, Noir).
- **Hotspots** (pill labels pinned in 3D, with links) and annotations.
- No scroll-linked camera, no 3D in grid, no separate mobile 3D yet.
- In Figma: draw the 3D area as a placeholder frame (render or still) with a
  transparent background for "floating product" looks; list model, camera views
  and hotspots in the Build notes.

## Commerce (vertical swipe)

Any button/caption/hotspot with a **postMessage** action opens Maglr's product
overlay (variants, basket, checkout via Shopify or WooCommerce):
`{"message":"commerce_open_product","product_id":"…"}` or
`{"message":"commerce_open_products","title":"Shop the look","product_ids":[…]}`
(`shopify_*` aliases still work). Product data loads live — do not design
prices into the page as fixed facts; design only the trigger. No product picker
in the editor yet.
