# Around the pages — sharing, languages, accessibility, reuse, extras

Things outside a single spread that still need a design decision or an asset.

## Sharing and search

- **Share image (og:image)**: by default an automatic screenshot of the page,
  cropped to landscape. "Page thumbnail" / "Alternative thumbnail" replaces it.
  → Make the first viewport legible as a landscape crop, or deliver a
  1200 × 630 share image per key page.
- **SEO**: meta title + description per page and per project. Add a SEO line to
  the notes for landing pages.
- **Favicon**: one square file (≥ 180 px, readable at 16 px) for tab icon and
  apple-touch-icon.

## Languages

- **One project per language** — no translated copies, no auto-translation.
  With several account languages a language switch appears on the overview page.
  Interface texts are translatable.
- **No RTL.** Leave ~30 % text growth for German/Dutch.

## Accessibility of the published page

Per element: alternative description, decorative (hidden), heading type (one H1
per page), describe link action, focus/reading order ("Reset order"). Add an
`A11Y` line to the notes: the H1, alt text for key images, what is decorative,
reading order of overlapping freeform layers. Popups close with Esc.

## PDF

The reader's "Download PDF" (not on every account) and "Convert to PDF" work for **freeform
pages only** and give a static snapshot — no animations, popups or other scenes.
Per page: show on Desktop / PDF, PDF margins, page numbers. When a PDF is a
deliverable, the freeform end state must read on its own.

## Personalization

"Personalise elements": text tokens like `[FIRSTNAME]` (fully or partly
replaced, default value) and "replace with user's profile image", filled from URL
parameters or the send module. Draw tokens visibly, test the layout with a long
value, write the default in the notes.

## Reading extras

- **Background audio** per page (mp3/webm/ogg), **desktop only**, dims while
  other media plays. Never rely on sound on phones.
- **YouTube/Vimeo load only after cookie consent** → always design a poster frame.
- **Content gate**: overlay with a form (Maglr, HubSpot, Marketo, Pardot) from
  page N after 0–2 s; background overlay color, close button color, optional
  close. Lead-gen publications need a gate frame + scrim color.
- **Cookie bar**: painted in the interface popup colors, overlaps the first view.

## Navigation environment (classic formats)

Admins style the chrome per environment: colors & fonts (titles, subtitle,
general text, buttons), round/square buttons and icons, progress indicator,
logo in the navigation menu, extra navigation arrows, side-menu tabs. The
**overview / landing page** (No / Basic / Scroll / Presentation / Vertical Swipe
overview) has its own background image + darken. For classic formats draw one
chrome specimen and the overview background, not chrome on every spread.
Stacked navigation pages: transition move / easing / crossfade, show back
button, open pages in a horizontal carousel, loop.

## Reuse: presets and starting points

- **Block presets** ("Save as preset", "Save selection as preset") and **scene
  presets** ("Save scene as preset"), plus effect/animation presets. Library
  scopes: Maglr standard, Client (always on), Team, Selectable per project,
  Project only; versioned. → Repeated Figma components (quote block, stat row,
  CTA band) are block-preset candidates; recurring spread types scene-preset
  candidates. Mark them `PRESET: <name>`. A preset always takes along the
  popups its links open (also chains), never the popup the block sits in.
- **Preset picker categories**: Openers & covers, Contents & navigation, Text &
  interviews, Numbers & charts, Photos & galleries, Steps & timelines, Scroll &
  interaction, Grids & cards, Contact & links, Popups & details, Multiple
  items; plus **Blank scene** and **Blank popup**. The + menu has "Basic
  layouts". Name the starting preset or blank in FORMAT.
- **Stock media** in the editor: Search online → Image / Video (Unsplash,
  Pexels) and Icon (Iconify); the Brand can fix an icon library. Name the source
  and ID (or icon set) so the builder fetches the same asset.
- **Builder permissions**: the designer can lock elements/rows for customer
  editors (Locked / Manage content / Full editing, "Lock inner width"). Mark
  what editors may change.

## Not available anywhere (say so instead of designing it)

Read-aloud/TTS, font-size switcher, reader dark mode/theme switch, high
contrast, reading time, lightbox/image zoom (only the commerce gallery), custom
cursor, configurable preloader/intro screen, scroll-to-top button (use a
Scroll-to link), print CSS, paywall, scheduled publishing, RTL, image-hotspot
container, "Go to state" from the editor.
