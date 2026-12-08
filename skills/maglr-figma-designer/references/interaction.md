# Interaction — links, actions, depth

Figma prototype links are **not imported** (except a button's Open link).
Every interaction is described in the Build notes (`INTERACT trigger →
action`) using these Maglr action names.

## Triggers

- **On click**: one main action + extra actions, optionally chained with a delay.
- **On hover** (desktop only): show/hide elements. Never the only way to reach
  information.
- Mobile carousel pages: tap left/right half = previous/next scene (built in).

## Link / action types

| Action (UI) | Use for |
|---|---|
| **Go to scene** | tabs/toggles/tap-throughs inside one page; Next / Previous / specific scene; "show hover state while scene is active" = active tab look (desktop) |
| **Go to page** | another page (spread), optionally a scene in it; "Start again" → page 1 |
| **Open / Close popup** | open a popup scene; close the current popup |
| **Show / hide element** | toggle/show/hide a group or element (freeform tooltips, small reveals; "close all other groups" gives an accordion-like reveal) |
| **Scroll to element** | jump within a long page (not in carousels) |
| **Open URL** | external link (current / new / parent window); booking pages |
| **Send e-mail** | mailto with subject |
| **Download file** | file from the project library (PDF) |
| **Share on social** | Facebook, X, Pinterest, LinkedIn, WhatsApp, mail |
| **Control navigation** | first page, back, previous/next page, overview, close subpage, menu panels; **Expand page / Close expanded page** (vertical swipe, not on every account) |
| **Control element** | video/audio play/pause, slideshow next/prev, Lottie/component play/restart/go to step, 3D camera switch or clip, drive a Tab menu / Accordion / Grid slider / Stepper |
| **postMessage** | commerce overlay (`commerce_open_product(s)`), custom integrations |

**Links inside running text** (inline link card): Open URL, Go to page, Open /
Close popup, Go to scene, Download file, Send e-mail — a word in body copy can
open a popup or jump to a scene, no separate button needed. (Only the Figma
import limits imported text links to http/https/mailto.) `tel:` works as an
Open URL.

**Deep links**: `?scene=<label>` opens a page on a scene, `?element=<label>`
scrolls to an element — handy for campaign links into one scene.

The Editor (Build) role only gets Popup, Scene, Page, Scroll to, URL, Mail,
File — keep pages that customers maintain within those.

Not available: "Go to state" (states exist but cannot be triggered), a click
trigger for animations (use show/hide), native hotspot element (use a free-
positioned button), quiz logic (use scenes).

## Choosing a depth mechanism

| Need | Use |
|---|---|
| Swap content in place (Lease/Sale, years, Road/Water/Rail) | scenes in one page + Go to scene (chips) |
| Step-by-step story | carousel scenes, Next/Replay buttons, tap zones on mobile |
| Controls or a menu that stay over every scene | sticky scene (first scene, transparent); its links Go to scene Next / Previous / a scene |
| Read more, long text, scrolling | vertical swipe: **Expand** into longread scenes; other formats: **popup scene** (scrollable) or a longread scene |
| Detail card on a drawing/photo | popup scene (desktop card beside, phone bottom sheet) |
| Tiny tooltip / label on freeform | hidden group + show/hide (set up mobile separately) |
| Topic from an overview | stacked navigation (page opens over the overview) or Go to page |
| Tabs/accordion inside a grid section | Tab menu / Accordion container (not on every account) |
| Product | postMessage → commerce overlay |

## Rules to remember

- In vertical swipe a **scene link + expand on one click is refused**. To open
  the longread at a specific scene: Scrollpage on both layouts + scene link.
- Popups and sticky scenes cannot be scene-link targets.
- Draw the **active state** of chips/tabs per scene (each scene frame shows its
  own chip active).
- Every tap target ≥ 44 px on the phone, away from the viewer's tap zones and
  chrome (see formats-and-viewer.md).
