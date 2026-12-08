# Proven spread patterns

Patterns that were designed in Figma, built in Maglr and held up in review.
Use them as a starting vocabulary, not a cage: invent new compositions when the
story asks for it, but say in the Build notes how they map to Maglr. Where a
Publication Kit section shows the pattern, its node id is given (`kit 6:44`).

| Pattern | What the reader sees | Maglr mapping |
|---|---|---|
| **Cover** | Fullscreen photo or looping video, one headline, one small tag | Grid scene, minHeightVh 100, first row stretch; row background image/video + one shade overlay. Freeform only for art-directed layering |
| **Intro + expand** | Short signed welcome + "Read the full …" | Grid scene + link to an **expand** (longread scene in the same spread) |
| **Stat grid** | Headline + 4×2 key figures (2×4 on phone) | Grid rows/columns; Counter/Gauge components when the number should count up |
| **Toggle as scenes** | Lease/Sale, 2025/2035, Road/Water/Rail/Air | One spread, N horizontal scenes, chips = scene links; same layout per scene so the switch reads as a toggle |
| **Tap-through story** | 5–7 steps, one fixed drawing, small text card per step | N horizontal scenes; fixed drawing in the same place, only marker + small card change; Next/Replay buttons = scene links; Carousel with direct transition (None) in vertical swipe, mouse scroll off |
| **Photo mosaic → photo tour** | Mosaic of 5 tiles, tile opens fullscreen tour | Mosaic scene + one fullscreen scene per photo; tile = scene link to that photo; × = back to mosaic |
| **Hotspots on a drawing** | Numbered dots on an illustration, tap opens a card | Freeform (positions in % of the drawing) or free-positioned children; popup scene per card (desktop card beside, phone bottom sheet) |
| **Drawn map / diagram** | Schematic map or plan, lines per category | SVG per scene, each animated part its own layer; no map tiles; real topology/coordinates |
| **Longread** | Hero + long article | Grid scene, no fixed height, text styles from the Brand; images inline; pull quotes |
| **Scroll story** | Sticky stage, cards scroll over, things move on scroll | Expand (longpage) with a sticky stage; freeform keyframes with scrub + sticky duration; camera never moves |
| **Animated drawing** | Drawing builds up when the page opens | Freeform scene, every part its own SVG layer; timeline in-animations (fade / maskedMove), loops for life (rotate, drift) |
| **Lookbook / editorial** | Big & small photos, extreme crop, word behind model, credits as the shop | Freeform for layering; shop via postMessage `commerce_open_product` on captions/credits, not buttons |
| **Shop the look** | Cut-out products, numbered badges | Freeform, transparent PNG cut-outs, staggered timeline entrance, badges with postMessage links |
| **Downloads / contact** | List of files; contact cards with tel/mail | Grid rows; download links to library files; `tel:` / `mailto:` links; booking = external link (no form unless asked) |
| **Stacked overview (hub)** | One central longread that reads as the summary of the whole publication: per chapter an eyebrow (chapter · minutes), headline, 1–2 sentences, one number, one image, one way in ("The whole story · 8 min ↗") | Stories navigation start page, **grid**; every teaser element = page link to the stacked page; a straight "thread" line with chapter stops ties the chapters together; closing row = index of all stories + contact |
| **Stacked page end** | No "next story" teaser. The page ends with "← Back to the overview" (Close level) and a small "Next in the overview" | Grid row at the end of every stacked page; keep the top-left ~80 × 80 px free for the interface close button (phone: first row top padding ≥ 84) |
| **Closing spread** | "You just read N spreads", one CTA, contact, a disclaimer when content is fictional | Grid scene on inverse surface; CTA external link (with utm); "Start again" = page link to spread 1 |
| **Swipe chapter · Lottie title page** | Color field, part line, one word, a line drawing that draws itself once | Grid 100vh, text 7 \| drawing 4; Lottie element in the heading color of the surface: keep a **black and a white copy** of the same Lottie for light and dark surfaces; max three chapter cards (kit `6:44`) |
| **Swipe portraits (people tap story)** | One person per scene: portrait photo + name, role, ≤ 25 words | Tap layout "Beside · split": photo 6 \| text 6, sides swap per scene; opening scene with title + "Start →"; ≤ 5 scenes; AI portraits labeled (kit `11:136`) |
| **Swipe video-ready card** | Fullscreen photo now, a 6–10 s silent loop later, small text | Glance card with the photo as row background; switch the row Background panel from image to video (autoplay, muted, loop, poster = still) when the clip exists (kit `7:21`) |
| **Swipe article in 3 slides, small white block** | Fullscreen photos, one small white text block per slide at a different place | Tap scenes (Carousel, None); block = one column on base, radius 12, padding 28, 400 wide (phone 294), ≤ 30 words; position per scene via row alignment (bottom left / top right / middle left) on the calm part of each photo (kit `11:91`) |
| **Swipe longread (Read more)** | Card with "Read the story +", the longread opens under it | Scrollpage with 2 scenes, Expand page / Close expanded page; lead, text sections, figures band, photo, quote band, handover; one per story or part (kit `8:134`) |

## Storyboard rhythm that works

- 20–25 spreads for a showcase publication; ~3–4 minutes of swiping. Every
  spread has one job.
- Alternate surfaces (base / base-2 / inverse / accent / on_image); never the same
  treatment twice in a row. The one signal/accent color is rare (one spread fully
  on it at most).
- Mix depth: most spreads are "snack-sized"; 2–4 offer an expand (longread) and
  3–5 use horizontal scenes. The reader decides how deep to go.
- Vertical swipe: Cover first and a closing spread last; never two depth cards
  in a row; every tap story has an opening scene and an ending.

## Design lessons

- **Overview pages are composed, not boxed.** An overview where every block
  sits in its own box, with no link from article to article, reads like a
  generic website. Compose with overlap (bleeds, free position, offsets) and
  give the chapters one visible thread. Keep it **grid**.
- **Straight lines in grid.** Row heights flex, so curved connecting lines break;
  use straight stretching lines (see grid-and-layout.md).
- **Articles stand on their own.** No "Chapter 1" kickers and no next-article
  teaser inside a magazine article page. A longread may carry plenty of text;
  bring back surface color bands (accent, accent-2, base-2 rows behind a block)
  and big headings (Heading XL / XXL) so it reads as a magazine, not a web page.
- **Build what an editor can repeat.** Blocks that will become presets use text
  styles and surfaces only: no inline font/weight overrides, no loose
  decoration layers (a drop cap is one text with Maglr's Drop cap setting; a
  quote mark belongs in the quote). Rendered images, icons and visuals are fine.
  The magazine feel must survive a Brand change, so it comes from structure:
  running head, kicker, standfirst, byline, margin column, numbered captions,
  container borders, scale contrast and surface rhythm.
- **Spread the features.** One or two Maglr capabilities per page, not all of
  them piled onto one.
- **Contrast.** Small text in a signal color (14 px kickers, caption numbers)
  easily fails AA in published output; keep the signal color for large or
  decorative marks.
- **Mobile type in vertical swipe.** Headings stay big on the phone. When a card
  needs room, shrink only reading text and intros (Body 18→16, Intro 20→17,
  Quote 32→26, long bold lead lines 24→20) as per-element overrides; never
  shrink titles, numbers or eyebrows.
- **Vary the rhythm.** Reusing presets must not turn every page into the same
  template. Give each page its own opener type and order (split photo, video,
  title over photo, color opener with a big figure) and check which template
  blocks are still unused before inventing a new one. When cloning a template,
  fix its old habits (a 2 px line rectangle becomes a container border).
- **Short does not mean bare.** A page of a few small blocks on white feels
  empty. Every page needs at least one big image (full row or full screen) and
  at least one color field.
- **White space.** On a 12-column page, text-led blocks end one column early
  (col 11), e.g. margin 4 | skip 1 | text 6, drawing 7 | legend 4. Bands, photos
  and card lists may still use all 12.
- **Line drawings sparingly.** One explanatory drawing per page at most, where it
  explains something a photo cannot (a cross-section, how something works).
  Draw it as SVG with one stroke weight family, ink lines and one accent color,
  an SVG export setting (imports as one image element), numbered callouts in the
  drawing and the legend as live text next to it. Rescale (not resize) the
  drawing for the mobile frame so callout numbers scale along.
- **Quiet layout, strong photos.** Photos carry the mood; the layout stays quiet.
  Flat colors on design pages, textures only when the brand asks for them.
- **Text on a busy photo:** crop the photo or use one deeper shade, not a box.
- **Step stories** use small text cards, never big headlines per step.
- **2D motion** only works on images taken straight from above or straight from
  the side; oblique photos or models cannot be animated convincingly with 2D
  keyframes.
- **Truthful content.** Maps match real topology. Numbers need a reference or a
  "fictional" mark.
- **Editable layers.** Never flatten a composition into one image to make it
  "import": content must stay editable in Maglr.
