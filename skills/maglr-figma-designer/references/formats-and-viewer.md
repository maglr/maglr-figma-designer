# Formats, scenes and the viewer around the page

## 0. Which format for which story (Maglr product guidance)

| Format | Best for | Page character | Design rules |
|---|---|---|---|
| **Slide publication** | Classic magazine, brochure, report; **presentations** (with the Maglr Presenter app you swipe horizontally through fullscreen slides) | Pages side by side horizontally. A page is fullscreen, or scrolls through several scenes. Mix fullscreen, hero + longread and carousel pages; long and short stories together | Variety is the point; one classic menu bar from the navigation environment |
| **Single longread (campaign)** | One campaign or article | One page, as long as needed | Cut it into scenes for rhythm and transitions; sticky elements for chapters |
| **Vertical swipe** | Instagram-like short stories, demos, lookbooks | Mostly fullscreen pages stacked vertically, swiped like Instagram. Inside a page: tap through scenes horizontally (stories concept), or open the underlying longread scenes with **Expand** | **Every page must fit one fullscreen screen, especially on the phone.** Desktop must not carry too much info. Image + short information. Deep content goes into expand longreads |
| **Micro content** | A single page, or a few single pages that link to each other; embeds | One page, **no interface** at all; a link to another page gives a fade transition | Design all navigation yourself (it is the only nav there is) |
| **Stacked navigation** (Stories) | Overview → topic, e.g. an annual report that starts as a long visual overview of topics | Full pages stack in the navigation: a click on a topic opens that page **over** the overview; the overview still overlaps on the left, so the reader can always jump back while pages stack | Start page = long longread or fullscreen + longread overview with visual topic tiles; topic pages are longreads |

## 0b. Page-building toolbox (pick per page)

- **Longread**: one scene can be as long as you want. Often easier: **cut the
  page into scenes**; a scene can get a transition (scroll effect).
- **Sticky scene**: the first scene can be sticky — it lies (transparent) over
  the rest of the page. Handy for menus.
- **Sticky elements** inside a longread scene: in freeform, and within a
  container/column in grid.
- **Popup scene**: open a scene as a popup in different configurations (left,
  right, center, long, bottom, full). Best for going deeper into a topic where
  the reader must be able to **scroll**.
- **Hidden groups/layers** (freeform): set invisible and toggle them with
  interactions (show/hide/toggle on click or hover). Downside: must be set up
  separately for mobile. Use for small popups and tooltips inside a freeform
  page; bigger stories belong in a popup scene.
- **Vertical carousel**: several fullscreen scenes under each other turned into
  a carousel via the page scene structure. Good in a slide publication or as a
  standalone embedded page. **In vertical swipe use only the direct transition
  (None)** — any other effect is confusing next to the vertical page swipe.

## 1. Project types (what the reader gets)

| Type (UI) | Reader behavior | Design for |
|---|---|---|
| **Vertical swipe** | TikTok/Instagram-like column of full-viewport cards, one page per card, snap-scroll vertically. Each card is **clipped to one viewport**; the rest of a page is reached through **Expand** (opens the page as a scrolling longread, close returns to the card). Its own viewer with its own chrome. | Phone-first stories, demos, lookbooks, brochures, annual reports |
| **Publications** (Slide navigation) | One page = one screen, pages turn horizontally (swipe/arrows); a page's scenes scroll vertically (Scrollpage) or flip (Carousel). Classic viewer with a configurable menu bar | Magazines, brochures, reports |
| **Micro content** (Vertical navigation) | Vertically stacked long scrolling pages, deep links to page/scene | Single landing pages, embeds |
| **Stories** (Stacked navigation) | Main page; child pages open on top of it (overview stays visible as an overlap on the left) and close back | Hub + detail pages, annual report overview → topics |
| **Websites, Offers, Print publications** | Classic viewer variants | |

### Stacked navigation specifics (reading model)

- The start page is a **central longread that works as the summary**: someone who reads only that page gets the whole publication in short. Do not reuse a contents page; the overview *is* the contents. Contact and colophon close the overview.
- Depth opens with a click: the topic page slides **over** the overview, which stays visible as a ~50 px strip on the left. The interface puts a close button **top left** of the stacked page; closing returns to the exact scroll position in the overview. Check the phone behavior in Preview.
- Topic pages are the full articles. They drop "next story" teasers and end by handing the reader back to the overview. Keep their top left clear for the close button.
- Draw a reference frame of the stacked state (overview dimmed underneath, page at x 50, close button), named without `/ Desktop` so it is not imported.

### Vertical swipe specifics

- The **first viewport of every page is the card**. Design it as a complete
  composition (cover-like); never let essential content start below the fold.
  Everything below is longread, reachable via an **Expand** link ("Read more",
  "See the full spec").
- Desktop: the next card peeks 24 px at the bottom (card = 100svh − 24 px).
  iPhone Safari: the card starts ~62 px under the status bar — keep the top
  ~62 px free of essentials on phones.
- Slide count is the same on desktop and phone (no per-device page
  visibility): size content per spread for the phone, split a spread in two if
  it does not fit.
- Expand = an element link "Expand page"/"Close expanded page" (not on
  every account: check it exists). To open the longread **at a specific scene**, use page
  scene structure **Scrollpage** on desktop and mobile plus a **scene link** —
  a scene link and expand on the same click is refused.
- Mobile carousel pages: **tap left half = previous scene, right half = next
  scene**, horizontal swipe ≥60 px changes scene. Buttons and links are exempt.
  This is how "horizontal scenes" / tap-throughs work for the reader.

## 2. Scenes

A page (spread) holds ordered scenes. Scene settings, in order: Design type,
Name, Scene type (fullscreen / longpage), Scaling, Behavior. Each scene has:

- **Design type**: Freeform (absolute canvas) or Stack/grid (see grid-and-layout.md).
- **Behavior**: **Page** (regular), **Popup** (opens above the page from a link,
  not in the flow), **Sticky** (first scene only: stays fixed while the next
  scenes scroll over it — transparent background possible).
- Two layouts: desktop and mobile.

**Page scene structure** (per page, desktop and mobile independently):

| Option | Reader | Settings |
|---|---|---|
| **Scrollpage** | all scenes form one scroll page | optional **Snap to section** (desktop); per-scene **Scroll effect**: Parallax, Zoom, Blur, Recede, Split, Iris, Diagonal, animate at Entry/Exit/Both |
| **Carousel** | one scene at a time | transition **Scroll** (moves ±100vh vertically), **Cross fade**, **Move & scale**, **Different easing**, **Fade & move** (0.7 s), **None (direct)**; Activate mouse scroll; Stop at last section; **Autoplay** ("Next scene after N s", **desktop only**). On phones assume a **direct jump** between scenes whatever the desktop effect |

For tap-throughs and toggles inside vertical swipe use **Carousel + None
(direct)** and **mouse scroll off**, so the wheel keeps swiping pages and the
reader is never confused about which way the story moves. Carousel motion is
vertical by nature; there is no horizontal slide effect. In slide publications
and embedded pages the other effects (Cross fade, Fade & move…) are fine.

**Scene links**: Go to scene (a specific scene, Next, Previous; optional hover
state while that scene is active), Open/Close popup, Scroll to element, and
navigation actions (first page, back, previous/next page, overview, close
level, expand, close expand, open menu/contact/share/search).

**Popups**: 9 positions; widths S 480 / M 720 / L 960 / Full; layout presets
Left, Right, Center (720 × 200), Long, Bottom, Full, Custom; height Auto / Fill /
Fixed; gutter 32 px; managed close button 40 px (default top right, inset 20);
transitions None / Fade / Fade-step / Move / Zoom (0.4 s). The popup scene's
own background (color, gradient or image) becomes the **scrim** behind the
panel (plus a 3 px blur); popup blanks start transparent. Esc and a click on the
scrim close it. Draw the scrim as the popup frame's fill (e.g. 60 % black) and
the panel as its one `Popup panel` child (figma-import.md → "Popup and sticky
scenes").

**Sticky scene over a carousel**: when a page switches scenes (Carousel), the
sticky scene is the one scene that stays visible, on top. Put controls that
belong to every scene (arrows, dots, progress, a chapter menu) there instead of
repeating them in each scene frame; popups still open above it.

## 3. Freeform canvas sizes and safe zone

| Preset | Canvas | Safe zone |
|---|---|---|
| Desktop Fullscreen Standard | 1380 × 820 | 1200 × 700 |
| Desktop Fullscreen Large | 1440 × 1000 | 1200 × 900 |
| Desktop Longpage Standard | 1280 × 1440+ | 1080 wide |
| Desktop Longpage Large | 1440 × 1800+ | 1200 wide |
| Mobile Standard / Medium / Large | 375 / 400 / 440 wide | 375×649 / 400×866 / 440×952 |
| Desktop Custom | any ≥ 50 px | ≤ canvas |

- **Fullscreen**: the safe zone always fits the window (contain); the canvas
  outside it crops or shows as bleed. **Scaling**: Original fit (never larger
  than 1:1) or **Zoom** (scales up as far as fits).
- **Longpage**: scales by width.
- **Original** (static size): for embeds.
- Safe-zone anchor: 9 positions on desktop fullscreen, top row on longpage,
  centered on mobile.
- Mobile freeform scales to the device width (375 safe width by default).
- Root-level elements can **float**: pinned to a screen corner/edge with an
  offset, outside the safe zone (logo top left, button bottom right).
- On the **desktop layout**, a fullscreen scene whose orientation differs from
  the window (e.g. landscape scene on a portrait tablet) shows a "rotate or
  enlarge" overlay. Longpage scenes do not.

Grid (stack) scenes have no safe zone: they are long pages with a minimum
height Auto/Half/Full/Large (10/50/100/150 vh). `100vh` = viewport minus an
opaque menu bar; in vertical swipe = the card height. Editor reference
viewport: desktop 1280 × 800, mobile 375 × 812.

**When is the mobile layout used?** When the page is narrower than 501 px. A
phone in landscape gets the desktop layout.

## 4. Viewer chrome — keep these zones clear

### Vertical swipe

**How it sits:** the card is the **full window width** (no centered column; any
max width comes from the page's own layout), corner radius 18. All chrome is
**fixed on top of the page** on desktop and mobile — nothing is reserved beside
the card. Desktop shows 24 px of the next page (+ 10 px gap) below the current
one; mobile shows none.

| Element | Desktop (≥ 768 px) | Mobile (< 768 px) |
|---|---|---|
| Top bar: logo, divider, search, page title — **white with a drop shadow, never adapts to the page** | y 15–59, from x 10 to at least 110 px from the right; logo 28 px high, max 140 wide, left inset 23 | y 5–50; logo 24 px high, max 110 wide; page title hidden when a logo exists; "n / N" page counter (27 px) top right |
| Right rail: page slider + menu icons | x W−85 … W−25, y 35 … H−60 → **reserve the right ~85–120 px** | — |
| Menu capsule (grid/overview, shortcuts, share, basket, comments/likes) | inside the rail, at its bottom | fixed **right 25, bottom 20**, ~54 px wide, ≥ 64 px tall + ~46 px per extra icon |
| Scene dots (only pages with a scene carousel) | bottom-center, bottom 36, ~26 px tall | bottom-center, bottom 41 + safe area, ~22 px tall |
| Swipe hint (landing page, first two visits) | bottom-center, bottom 110 | same |
| Reader close button (expanded) | 55 px, top 12, right 12 → keep **77 px** right clearance at the top | right 22 → **87 px** clearance |
| iPhone status bar | — | top ~62 px under the status bar |

**What the interface already provides** (set per navigation environment by an
admin, not per page): the **logo** ("Logo in navigation menu", one image, no
light/dark variant; opens the overview when that is on), the overview/grid
button (always), menu items Content, Issues, Extra information, Contact form,
Subscribe, Share, Search, Download PDF, Sitemap (each can also be a shortcut
icon in the capsule), comments/likes/bookmarks for logged-in readers, and the
commerce basket when a store is connected. Icon color of the capsule and reader
controls follows the Style setting "Extra navigation arrows › Icon color".
**No per-page setting hides the chrome or the logo.**

Design rules that follow:
- Do **not** draw your own menu, page counter, search, share or basket, and do
  **not** repeat the logo on every page: the white top bar shows it on every
  page, the cover included. On the **cover** the brand may still appear as part
  of the composition (a large wordmark or lockup), placed clear of the top bar
  (desktop below ~y 88, phone below ~y 64) so it does not read as a double logo.
- Expect a white bar over the top of every page: dark full-bleed photos stay
  fine, but do not put headlines or key details in the top ~60 px (desktop) /
  ~50 px (phone).
- Desktop: keep the right ~120 px free of text and buttons (rail).
- Phone: keep the bottom-right ~76 × 220 px free; bottom content ends above
  ~y 667 on an 844 frame, or leave the right ~76 px free.
- Carousel pages: keep a bottom-center band (~70 px) free for the dots.
- Mark the zones in Figma on a locked layer "Viewer chrome · reference only",
  hidden before import.

### Classic viewer (Publications, Micro content, Stories)

These navigations mostly sit **outside** the page area, so they rarely conflict
with the design. Space is reserved when "Display menu" is "Menu next to page"
with Classic, Pagename, Text, Dots or Stories (top 50, bottom 55, sides 50;
mobile a 50 px bar at the bottom, at the top for Pagename). "On top" /
transparent / shade bars overlay the page — keep that band clear. The logo
shows in Classic, Pagename, Text, Dots and Stories menus (not in Minimal or the
stories right-top menu). Micro content has no interface at all. **Presenter
apps**: None, Classic or Minimal menu, next to page or on top, optional
auto-hide after 2 s — fullscreen slides keep their full area.

Menu styles: No menu, Classic (default, bottom), Minimal, Pagename, Text, Dots,
Stories, Right top (stories). Positions: corners, edges. Display menu: "Menu
next to page" / "Menu on top the page" / "Gradient menu on top the page". An **opaque** bar shrinks the page (top 50, bottom 55, side 50; mobile
bottom or top 50); a **transparent** bar overlays it — keep that band clear.
Arrows: none, left/right (vertically centered, 45×60 / 60×100 px), bottom right
(50×50 at right 35 bottom 35), carousel. Ask which menu the project uses before
fixing margins.
