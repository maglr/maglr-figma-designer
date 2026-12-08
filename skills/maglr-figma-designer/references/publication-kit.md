# Maglr Publication Kit (Figma)

A neutral starter file: house style foundation + import-ready templates for the
three publication formats. Start new work by duplicating it (or copying sections
from it) instead of drawing pages from scratch.

- File: `cwJmWzxKA8encJna2XoYz7` — https://www.figma.com/design/cwJmWzxKA8encJna2XoYz7
  (view access is needed; ask your Maglr contact)
- One shared kit photo (AI-generated, fictional place; source frame on 01 House
  style) fills every image slot, so the templates read as one set.
- All names, copy and photos are neutral placeholders.
- Colors and type are example values. Swap
  the Palette variables, the fonts in the text styles and the Logo component.

## Foundation (page `1:2` · 01 House style)

- Variables: `Palette` (ink, stone, paper, primary, secondary, highlight, white;
  hidden primitives), `Brand surfaces` with modes base / base-2 / inverse /
  accent / accent-2 / on_image (color/background, heading, text, border,
  button/*, button/hover/*), `Measures` with Desktop / Mobile modes (spacing,
  radius, content/max-width, grid/gap, section/hero/card padding).
- Text styles `Desktop/…` and `Mobile/…`. Headings (→ Maglr heading element):
  Heading Display, Heading XXL–XS, Subheading. Text (→ richtext): Intro, Body,
  Quote, Footnote, Eyebrow. `Button` = label style of the Button component only.
  Effect style `Card elevation`.
- Components (frame `2:2`): Logo `2:3`, Button set `30:92` (Variant = Primary /
  Secondary; hugs the label, padding/radius from Measures, colors from the
  surface; imports as a Maglr button),
  Link button set `2:38` (Ghost / Icon × Default / Hover × Desktop / Mobile),
  Swipe sign set `2:58`
  (Read more +, Close −, Next →, Next icon, Popup link, Link out ↗, Chip, Chip
  active), Card shape set `2:71`, Media placeholder set `2:80`.
- Documentation blocks 00–07: principles, palette, surfaces, type scale, grid and
  spacing, viewer chrome zones, photography, composition and depth.

## Templates

Every template = one Section with `… / Desktop` + `… / Mobile` frames (plus scene,
popup or expand frames) and a yellow Build notes card. Rows set their surface
mode, so a template recolors with the Brand. Every Mobile frame has a layout grid
of Columns 6, Gutter 24, Margin 25 (Maglr: column gap 24 + gutter 1) and 25 px
side padding.

| Page | Sections (node ids) |
|---|---|
| 02 Slide publication `1:3` | S01 Cover `20:2` · S02 Welcome + contents `20:48` · S03 Visual index `20:181` · S04 Article anatomy `21:6` · S05 Toggle (2 scenes) `21:96` · S06 Quiz (question + answer) `21:189` · S07 Popup page + popup `21:251` · S08 Photo essay with snap `22:54` · S09 Closing (programme, form, CTA) `22:107` |
| 03 Stack longread `1:4` | P01 Hero big photo `14:2` · P02 Split `14:30` · P03 Big number `14:56` · P04 Breather `14:102` · P05 Statement `14:119` · P06 Scroll steps `15:6` · P07 Window article `15:61` · P08 Color mosaic `15:92` · P09 Index column `15:160` · P10 Plate `15:222` · P11 Spread `16:12` · P12 Title as image `16:44` · P13 Title over photo edge `16:76` · P17 Front page `16:107` · P18 Silence `16:144` · Blocks: Lead + margin figure `17:13`, Figures band `17:38`, Photo + overlap card `17:80`, Quote on photo `17:107`, Drawing + legend `17:123`, Interview conversation `17:190`, Credits strip `17:228` · Scroll sections: SS01 Cover covered `18:13`, SS02 Word wall `18:41`, SS07 Stacked cards `18:82`, SS09 Before/after on scroll `18:157`, SS10 Horizontal moment `18:193`, SS13–14 Door + index + CTA `18:265` |
| 04 Vertical swipe `1:5` | A · cards: 01 Cover `6:2` · 02 Statement `6:25` · 03 Chapter / Lottie title page light + dark `6:44` · 04 Glance photo `7:2` · 05 Glance video `7:21` · 06 Glance figure `7:42` · 07 Glance list + popup `7:65` · 08 Tap story `8:26` · 09 Choice `8:72` · 10 Read more + expand `8:134` · 11 Voice `9:45` · 12 Before/after `9:73` · 13 Compare `9:106` · 14 Guess `9:148` · 15 Hotspots `10:49` · 16 Route `10:94` · 17 Closing `10:152` · B · tap layouts: B01 Caption `11:54` · B02 Small panel, moves per scene `11:91` · B03 Split `11:136` · B04 Framed `11:171` · B05 Inset `12:60` · B06 Triptych `12:85` · B07 Mosaic `12:114` · B08 Stagger `12:142` · B09 Popup photo `12:170` · B10 Popup read on `12:187` · reference card (rules, signs, word budgets, story recipes) `13:65` |
| 05 Concepts `1:6` | the written concepts document: formats, principles, composition rules, openers, scroll moments, scroll sections, swipe system, depth, Figma → Maglr lessons |

## Using it

1. Duplicate the file per publication; never design in the kit itself.
2. Swap the Brand: Palette values, fonts in the text styles (keep the Maglr
   names), the Logo. Check the surface specimens on 01 House style.
3. Copy the sections you need into the project file (cross-file copy is a manual
   or plugin step; an agent working through a Figma API usually cannot copy
   nodes between files, so it rebuilds them with the same structure).
4. Replace the kit photo (one AI-generated image of a fictional place in every
   image slot; before/after slots show it in black-and-white) with real photos
   (≈ 2× display size) and slot texts
   within their word budgets; delete layers named `Kit label · remove before import`.
5. Adjust the Build notes, then import per section with the Figma to Maglr plugin.
