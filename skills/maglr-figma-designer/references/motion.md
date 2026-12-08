# Motion — what Maglr can animate, and how to specify it from Figma

Nothing animates in the editor canvas; motion plays in Preview and on the
published page. Figma cannot show it either, so motion lives in the **Build
notes** (one MOTION line) or, for anything complex, a separate **Motion spec**
frame. Figma prototype interactions are not imported (except a button's Open
link).

## 1. Element animations (every element)

Each element has four blocks: **Start animation** (in), **Repeating animation**
(loop), **End animation** (out), and **Scroll path animation** (longpage only;
cannot be combined with in/out/loop on the same layout).

**Start / End types:** Move, Move Step (25 px), Fade, Fade Step, Zoom, Rotate
(degrees + pivot), Flip, Blur, Masked move (slides out from behind its own box),
Masked zoom, Keyframe (freeform only), Animate children (group passes its
trigger to children). Direction: 9-way grid.

**Text animations** (with the grid editor, text elements only): Text-Fade, Text-Scale,
Text-Rotate, Text-Blur, Highlight, Color switch, Typewriter — per character,
word or line, with stagger 0–1.

**Triggers:**
| Trigger | Plays | Where |
|---|---|---|
| Timeline | when the scene becomes active, at its delay | everywhere; the only trigger on fullscreen scenes |
| Viewport | when the element crosses a start line (0–100 % of the viewport, top/center/bottom edge); optional "Restart in view" | longpage scenes (all grid scenes, mobile layouts by default) |
| Scroll (scrub) | progress follows scroll distance: px, % of screen, or "While sticky" | longpage scenes |

There is no click trigger: a click/hover **action** (Show / Hide / Toggle
element or group) plays the target's Start or End animation. Elements hidden by
default appear only through such an action.

**Timing:** duration ≥ 0.2 s, delay per element; scene timeline ≥ 10 s.
Stagger = increasing delays (0, 0.15, 0.3 …), "Animate children" on a group, or
the text-animation stagger. No global stagger control.

**Easing:** Linear, Pow (easeIn/Out/InOut), Bounce, Back, Elastic, Expo, Slomo
(in/out/inOut each). No custom bezier — map springs to Back or Elastic.

**Simple panel (guided Build / editor role):** only Move, Move Step, Fade, Fade
Step, Zoom, Masked move; mode Appear or Scroll; speed fast/normal/slow
(0.4/0.7/1 s). If non-designers must maintain the page, stay within these.

**Good taste defaults:** fade-in 0.4–0.7 s, easeOut, delays 0–0.2 s; animate one
meaningful unit (not both a parent and its children); keep navigation and key
data usable at once; no perpetual loops or exit effects on reading content.

## 2. Loops and hover

- **Repeating animation:** Bounce, Flash, Pulse, Rotate (left/right), Rubber
  Band, Shake, Swing, Tada, Wobble, Jello, Move (Up-Down / Left-Right +
  intensity), Rock. Duration ms, repeat ∞ or 1–75. A "bob" = Move Up-Down; a
  rotor = Rotate. No free drift path (use keyframes for that).
- **Hover effect** (desktop only, removed on the mobile layout): shadow, inner
  shadow (buttons/shapes), text shadow, underline, greyscale, **backdrop blur**,
  background color, text color, text stroke, Grow, Move, Rotate, opacity,
  border, rounding, **Attention seeker** loop (Bounce, Pulse, Shake, Tada…). No
  element blur on hover. Never rely on hover for meaning — phones have none.
- **Cursor movement** follows the mouse on desktop and device tilt on (mostly
  Android) phones; never put meaning in it.

## 3. Keyframes and scroll paths (freeform only)

- Keyframe frames set **X/Y along a path, rotation, width/height** (not for text
  or groups) and per-frame effects (opacity, colors, shadow, blur, border,
  radius).
- Paths are **quadratic (Q) segments**; **Auto rotate** follows the path tangent
  (+ angle offset 0–360°). Auto rotate is per animation, not per keyframe — a
  vehicle that must reverse becomes a second element.
- Scroll path: the keyframe path scrubbed by scroll (longpage), with "Page
  position is Ending / Start", acceleration −1…1 and delay per segment.
- Not in grid scenes. Do not convert a responsive design to freeform only to get
  motion.

Specify keyframes in a **Motion spec** frame: canvas size, per element a table
`scroll % · center x,y · Q control point`, autoRotate on/off, offsets.

## 4. Scroll-driven, sticky, scrub

- **Scrub on scroll** for media: video (frame position, WebCodecs — needs a
  short, densely keyframed MP4; Safari ≥ 16.4/Chrome/Edge), slideshow (slide
  index), Lottie, Gauge, Bar, Counter, Diagram, Before/after slider. Ranges:
  Viewport (start/end %), Custom (px), Sticky (before/on sticky start/end,
  while sticky). Smooth None / Fast / Slow. Not for YouTube/Vimeo.
- **Sticky** in grid: a child pins (top/center/bottom + offset) within its
  parent's height (the parent is the rail). The editor simulates Top and
  Center; check Bottom in Preview. A scrub on a sticky child runs over
  the pin travel → "sticky stage" scroll stories in grid.
- **Sticky** in freeform: free position or screen-border, "Sticky for" +
  margin; animations can start "On sticky position" and last "While sticky".
- **Parallax**, three kinds: element Parallax effect (acceleration, damping);
  grid image / video / slideshow background **Fixed (parallax)** (clipped
  preview in the editor, mobile override, works on iOS); scene scroll effect
  **Parallax**.

**Format rule:** scroll triggers need a **longpage** scene. In **vertical
swipe** a page is a one-viewport card that does not scroll until the reader
expands it → scroll motion only runs inside the expand/longread. The first
viewport of every page must work without scrolling (timeline animations).

## 5. Scene and page transitions

- **Scroll effect per scene** (Scrollpage): Parallax, Zoom, Blur, Recede,
  Split, Iris, Diagonal; animate at Entry / Exit / Both (grid editor).
  Not every variant renders differently yet — verify each effect in Preview.
  Not on popup or sticky scenes.
- **Carousel transition per page:** Scroll, Cross fade, Move & scale, Different
  easing, Fade & move (fixed 0.6–0.7 s), None (direct). In vertical swipe:
  direct only.
- **Popup transition:** None, Fade, Fade-step, Move, Zoom (0.1–2 s, default 0.4).
- **Slideshow element:** Fade, Slide, Zoom + more effects (bounce, flip…), pace
  Calm/Normal/Fast, autoplay, arrows, dots, swipe, **Ken Burns** zoom. Grid
  containers can have an auto-playing slideshow background (fade).

## 6. Media playback

- **Video:** Autoplay (forces mute), Sound, Repeat, Controls (+ custom play
  button image, start at sec), Fill. Autoplay with sound only after a click. On
  longpages video plays in view and pauses out of view. Sources: upload, mp4/webm
  URL, YouTube/Vimeo.
- **Lottie:** Auto start, Loop, Show controls; .lottie or .json; scrub-able;
  Play/Pause/Restart via "Control element" actions.
- **Counter / Bar / Gauge / Diagram / Before-after:** own duration/ease/autostart;
  count up when in view or scrub.

## 7. How to draw motion in Figma

- Show the **end state** in the Desktop/Mobile frames (that is what imports).
- Extra states as clearly labeled frames outside the import naming
  (`lbl · S3 50 %`) or as `/ Mobile · end state` (only the first state imports).
- Every part that moves separately = its own layer (own SVG export setting for
  drawings). Vehicles/sprites: draw straight from above (or side), nose to +x,
  centered contact shadow.
- Reduced motion is partial. Respected: loops and hover animations, scene
  scroll effects, popup transitions, text-animation stagger, grid slider,
  counter/gauge/bar/before-after/diagram. Ignored: element in/out animations,
  parallax, cursor/tilt, slideshow + Ken Burns, charts, Lottie, default scene
  transitions. Keep essential info readable without motion.
