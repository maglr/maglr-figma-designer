# Typography extras and visual effects

Things that look "designed" in Figma but are **live, editable** in Maglr — so
draw them as text/effects, never flatten them into images.

## Typography

| Feature | Maglr (UI) | Draw it in Figma as |
|---|---|---|
| Outlined type | **Stroke** (width, color) on Heading, Text, Button; also a hover effect | text with a stroke |
| Text shadow | Effect → **Text shadow** (blur, x/y, color, spread) | drop shadow on the text layer (only the last one survives import) |
| Newspaper columns | Typography → **Columns** + Spacing | one text box, note "2 columns, 24 gap" |
| Vertical text | **Vertical text** → Place text vertical (works in grid too) | rotated text, note "vertical text" |
| Highlighter | inline **Text background** per range | per-range highlight, not a rectangle behind the text |
| Threaded story | overflow "+" → **Flow into new frame** (freeform, not on every account) | frames named in reading order; `OPEN: verify` if unsure |
| Text wrap around objects | freeform, not on every account | text beside a cut-out, note it |
| Lists | Disc, Square, Circle, Arrow, Roman, Alpha, Decimal, Decimal leading zero; nested | a real list, not separate numbers |
| Super/subscript | "Script" | footnote markers as text |
| Drop cap | lines, padding, own font/color | first letter styled |
| Line breaks | soft hyphen, non-breaking space, zero-width space | big display words must fit the phone column; note intended breaks |
| Mobile-only copy | text "overwritten on mobile" | a shorter phone headline is fine; note it in MOBILE (it stops syncing with desktop) |
| UPPERCASE | text transform (other cases are not imported) | Figma "Upper case" |

Underline effect: solid/dashed, underline / overline / line-through.

- **Localized glyphs** are off: canvas and publish turn off OpenType `locl`,
  so language-specific letterforms never appear.
- **Gradient or image text fill**: per-word colors on such text are blocked.

## Effects (any element unless noted)

- **Backdrop blur** (frosted glass): Effect → Backdrop (px). A Figma
  *background blur* on a translucent card maps 1:1 — keep the fill translucent.
- **Blend modes** (16): Darken, Multiply, Color burn, Lighten, Screen, Color
  dodge, Overlay, Soft light, Hard light, Difference, Exclusion, Hue,
  Saturation, Color, Luminosity, Plus lighter. Figma blend modes map directly.
  In grid only headings and rich text blend, and only over a backdrop (a
  background or a lower layer in the same grid container); in freeform an
  element blends within its group or mask.
- **Shadows**: outer shadow with spread on all elements; inner shadow on
  buttons and shapes (follows the box, not a path).
- **Greyscale**, **blur** (static), **opacity**.
- **Buttons**: keyframe effects offer Text color and Stroke; a button's hover
  text color and stroke live in its own Hover tab, not in hover effects.
- **Borders**: Solid, Dotted, Dashed, Double, Groove, Ridge, Inset, Outset;
  **per side** and **per corner** (a dashed top rule only, one rounded corner).
- **Translucent Brand colors**: a token binding can carry alpha → "primary at
  12 %" stays linked to the Brand. Draw it as the variable + opacity, not a new hex.
- **Custom scrollbar** for scrolling text/tables: color, width, margin, track,
  hide.
- **Overflow shadow + icon** on horizontally scrolling tables and charts.

The editor's page performance check counts autoplay videos, shadow effects,
elements, iframes, SVGs and scenes — keep heavy effects in proportion.
