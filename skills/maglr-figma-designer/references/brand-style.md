# Brand style — what to set up in Figma so it becomes a Maglr Brand theme

A Maglr **Brand theme** (Brand style) belongs to the account and can be linked to
projects. It holds color roles, surfaces, fonts, a type scale, spacing density,
corners and button/card shapes. Design the Figma brand foundation in the same
shape, so building it in Maglr is copying values, not translating concepts.

## 1. Fonts — account fonts only

- A font must exist in the account's **font library** (Settings → Fonts). Sources:
  Google Fonts (when enabled for the account), uploads (TTF, OTF, WOFF2),
  Adobe kits. An unknown family imports as a placeholder and triggers the
  missing-font popup.
- Rule: **choose from fonts already on the Maglr account**. Before
  styling, check the list (the Maglr MCP server's font list when it is
  connected, or ask). If a font is
  a stand-in, say so in the foundation ("Outfit stands in for Greycliff CF").
- Font roles: heading, text, button, subheading, eyebrow, intro, quote. Two or
  three families is the sweet spot (display/heading + text + optional mono for
  labels/data).

## 2. Color roles (the palette Maglr needs)

| Role | Meaning | Default |
|---|---|---|
| primary | brand color, accent sections, primary buttons | #00A88F |
| secondary | hover / second brand color | #0B6B8A |
| action | main CTA fill | = primary |
| accent | highlight color (rare) | #F6C453 |
| text | body text | #111827 |
| subtext | muted text, captions | #6B7280 |
| border | lines, dividers | #E5E7EB |
| background | page | #FFFFFF |
| surface | section tint | #F3F4F6 |
| onPrimary / onSecondary / onAction / onAccent | text on those fills | |
| onImage | light text on photos | #FFFFFF |
| imageOverlay | shade color over photos | #111827 |
| data1–data6 | chart series | |

In Figma: one **primitives** collection (named brand colors, e.g. `color/concrete`)
plus a **Brand surfaces** collection (below). Paint with **color variables**,
not paint styles — the importer only reads COLOR variables (they become project
swatches). Give every bound paint a sensible fallback color.

## 3. Surfaces (the section system)

Every section of a Maglr page sits on a **surface**. A surface defines ten paints:
background, text, heading, border, buttonBackground, buttonText, buttonBorder,
buttonHoverBackground, buttonHoverText, buttonHoverBorder.

| Key | What it is |
|---|---|
| `base` | default light (or dark) page section |
| `base-2` | second neutral (light gray / cream) |
| `inverse` | the other side of the lightness divide (dark band) |
| `accent` | brand-color section (= primary) |
| `accent-2`, `accent-3` | secondary color / accent color sections |
| `on_image` | text and buttons over a photo/video with overlay |
| `card` | card on a section, only when it differs from the section |

Build it in Figma as a variable collection **"Brand surfaces"** with one mode per
surface key and variables `surface/background`, `surface/text`,
`surface/heading`, `surface/border`, `surface/button-bg`, … aliasing the
primitives. Set the mode explicitly on every spread frame and on cards. Then a
spread's colors switch by mode, exactly like Maglr switches by surface.

Design rules: name the surface in the Build notes; alternate surfaces through
the storyboard; one accent/signal color used sparingly.

## 4. Text styles (exact Maglr names)

Brand text styles Maglr generates: **Heading XXL, Heading XL, Heading L, Heading
M, Heading S, Heading XS** (= H1–H6), **Subheading**, **Body**, **Footnote**,
**Intro**, **Quote**, **Eyebrow**; buttons **Primary** / **Secondary** (or one
scanned **Button**); containers **Section** and **Card**. Subheading and Quote
exist only when the Brand has a font for them.

Fallback scale without a Brand (px): XXL 48, XL 32, L 20, M 16, S 14, XS 12,
intro 20, body 16, footnote 14; line height tight 1.1 / normal 1.4 / relaxed
1.6; letter spacing −0.5 / 0 / 1.

Default Brand (the standard starter): heading Figtree ExtraBold (800), text PT
Sans Regular, button PT Sans Bold, intro PT Sans Bold, eyebrow Figtree Bold;
desktop XXL 120, XL 80, L 50, M 30, S 22, XS 18, intro 22, body 18, footnote
14 (mobile XXL–XS 48/40/32/24/20/18, intro 20); line height tight 1.1 /
normal 1.5 / relaxed 1.8; surfaces base, base-2, inverse, accent, accent-2,
on_image (no `card` surface — Card is a container style); Primary / Secondary
buttons radius 24. No Subheading or Quote style.

You may (and usually should) set bigger display sizes — the Brand stores the
values you choose.

In Figma name the styles **`Desktop/<Maglr name>`** and **`Mobile/<Maglr name>`**
(e.g. `Desktop/Heading XXL`, `Mobile/Heading XXL`). The importer pairs them into
one Maglr style with a mobile override, and imported texts link to it. Extra
styles you need (Number XL, Label, Data, Caption) are fine — name them clearly;
they become project styles next to the Brand.

**Heading or text is decided by the style name.** A style name that contains the
whole word **Heading**, **Subheading**, **Title** or **Display** imports as a
Maglr **heading** element; every other name imports as **richtext**. A Brand
standard style with the same name (full name or the last `/` segment) wins
(Maglr standards: Heading 1 and Subheading = heading, Body = richtext, Button
= button subtype). So:

- Headings: `Heading Display` (not plain "Display"), `Heading XXL`–`Heading XS`,
  `Subheading` (a heading, also without a Brand).
- Text (richtext): `Intro`, `Body`, `Quote`, `Footnote`, `Eyebrow`, and extra
  labels such as `Caption`.
- Keep the two groups visibly apart on the type specimen (Publication Kit:
  "Headings → Maglr heading element" / "Text → Maglr richtext").
- `Button` stays a text style, but only for the label inside the Button
  component; it is not a type role on the specimen.

## 5. Spacing density, corners, buttons

- Density: **compact** (4/8/12/20/32), **normal** (4/8/16/32/64), **airy**
  (8/16/24/48/80) for xs/s/m/l/xl.
- Corners: **none** (square), **small**, **medium**, **round** (buttons become pills).
- Buttons: one shape per type across surfaces; colors come from the surface.
  Build them as one **Button component set** with variants **Primary** (fill =
  surface button background, label = button text) and **Secondary** (2 px
  outline in the button border color, label = heading color): auto layout that
  hugs the label, padding and radius bound to the spacing / radius tokens, the
  label in the `Button` text style. Use instances in every template, never loose
  frames. Such a button imports as a Maglr button linked to the Brand button
  type its Variant names (figma-import.md → Construction rules).
- Starter in the editor: Default (Figtree + PT Sans, normal, small corners).
  Editorial (serif + sans, airy, medium) and Precise (compact, square) are
  available through the Maglr MCP server.

## 6. Brand style v2: logos, navigation colors, visual language

Not on every account (Icons always are):
- **Logos with roles**: primary (default), on_light, on_dark, on_image,
  favicon. Deliver every variant + a square favicon in the "02 Logo" section.
  (The vertical-swipe top bar uses one image only, on white.)
- **Navigation colors per chrome part**: Overview, Menubar, Flyout navigation,
  Side menu, Consent & overlays, Minimal controls — each a surface plus
  background, heading, text, border, active and hover. Branded chrome or cookie
  bar is specified here, never drawn into pages.
- **Visual language**: imagery style description with up to 4 references and 24
  examples per category; **Writing style** text; **Icons** library. The
  foundation's graphic-elements and media sections feed these.
- **Translucent tokens**: a color token can carry alpha (tints stay linked).

## 7. Foundation page layout in Figma (proven)

Sections in this order: 01 Foundations (colors, type, grid, spacing) · 02 Logo ·
03 Graphic elements (icons, patterns, signature drawing) · 04 Components ·
05 Surfaces (one specimen per surface mode) · 06 Storyboard · 07 Applied spreads ·
08 Media (AI examples, clearly labeled). Components stay surface-driven (no
Light/Dark variants; instances on dark carry an explicit surface mode).

Creating the Brand in Maglr happens in the editor (M menu → Brand Libraries →
Create Brand theme) or through the Maglr MCP server. The create dialog
asks "Your website URL" → **Scan website** (about two minutes, "Stop check"),
or "Or start with a standard style", which creates the Default starter
directly. No starter picker, no color questions; the name is edited later
under Basics, the other roles under Advanced → Colors. If the author declines
the website's fonts, the starter fonts are used only when active in the
account font library, otherwise Arial.
