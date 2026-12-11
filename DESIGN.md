---
name: Ömer Pehriz
description: A quiet, premium studio site where real product screens carry the pitch.
colors:
  night: "#0b0b0c"
  night-2: "#161618"
  night-3: "#232326"
  paper: "#f5f5f7"
  white: "#ffffff"
  ink: "#1d1d1f"
  mute: "#6e6e73"
  mute-dark: "#a1a1a6"
  line: "#d2d2d7"
  gold: "#c9a45c"
  gold-soft: "#dcbf86"
  gold-deep: "#8b6b2e"
typography:
  display:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.006em"
  label:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 500
    lineHeight: 1
  script:
    fontFamily: "Great Vibes, cursive"
    fontWeight: 400
    lineHeight: 1
rounded:
  focus: "6px"
  frame: "0.9rem"
  input: "0.85rem"
  card: "1.75rem"
  tile: "2rem"
  pill: "999px"
spacing:
  header: "4rem"
  section: "8rem"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.35rem"
    height: "2.875rem"
  button-gold-hover:
    backgroundColor: "{colors.gold-soft}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 1.35rem"
    height: "2.875rem"
  chip:
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 1.05rem"
    height: "2.75rem"
  chip-selected:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
  field:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    rounded: "{rounded.input}"
    padding: "0.8rem 1rem"
  tile-dark:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    rounded: "{rounded.tile}"
  tile-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
---

# Design System: Ömer Pehriz

## Overview

**Creative North Star: "The Showroom"**

The site works like a product showroom at night. The surfaces are black and soft white, the type is tight and confident, and real client sites sit on stage in device frames. The work does the selling, and the chrome stays quiet. The site deliberately echoes the studio's own client work (Konyap Mühendislik, Ober Yapı): dark ground, a single gold accent and a handwritten signature.

Two details define the brand and must survive any change:
- **The signature.** "Ömer Pehriz" is set in Great Vibes gold script, in the header, the about section and the footer.
- **The device duo.** A browser-framed desktop screenshot with the phone screenshot overlapping its corner, both at their real aspect ratios.

The site rejects decorative gradients-as-content, glassmorphism cards, neon tech accents, invented stats and templated eyebrow labels.

**Key Characteristics:**
- Alternating black and white/paper bands with generous vertical rhythm.
- Every project is shown through real screenshots in browser and phone frames.
- One accent: gold, used for primary actions, status and links.
- Large tight display headlines; a muted second clause in the hero.
- Pill buttons, large-radius tiles, no hard shadows except under devices.

## Colors

The palette is near-monochrome with a single warm metal.

### Primary
- **Showroom Gold** (#c9a45c): primary buttons on dark, selected chips, focus outline, links on dark.
- **Pale Gold** (#dcbf86): hover for gold buttons.
- **Burnished Gold** (#8b6b2e): gold for text on light surfaces, such as links, numerals and signatures. It is the only gold that passes AA on white.

### Neutral
- **Night** (#0b0b0c): hero, dark tiles, services, quote, footer, page background.
- **Night Raised** (#161618) and **Night Edge** (#232326): cards and the form panel on dark.
- **Paper** (#f5f5f7): alternate light bands and cards.
- **White** (#ffffff): light bands and tiles.
- **Ink** (#1d1d1f): text and dark buttons on light.
- **Mute** (#6e6e73) and **Mute Dark** (#a1a1a6): secondary text on light and on dark.
- **Line** (#d2d2d7): hairlines on light.

### Named Rules
**The One Metal Rule.** Gold is the only accent hue. Don't introduce a second accent color.

**The Contrast Gold Rule.** Text gold on light surfaces is always #8b6b2e. #c9a45c is used only on dark surfaces or as a fill.

## Typography

**Display Font:** Inter Tight 600 with -0.035em tracking. It is tight and confident.
**Body Font:** Inter, 1.0625rem/1.6.
**Script Font:** Great Vibes, used only for the signature.

All fonts load the latin-ext subset for Turkish.

### Hierarchy
- **Hero** (display, clamp 3.25–8.75rem, 0.94 leading, -0.045em): three stacked lines, the last in gold.
- **Section title** (display, clamp 2.4–4.25rem, ends with a period): centered, with an intro in mute below.
- **Tile title** (display, clamp 2–3.1rem): project name, followed by a "kind · status" line.
- **Card title** (display, 1.6rem).
- **Body** (1.0625rem, max ~60ch).
- **Label** (0.88–0.98rem, weight 500): buttons, fact labels, nav.

### Named Rules
**The No-Eyebrow Rule.** Status, year and kind sit below the title, never as a kicker above it.

## Layout

- Container max width is 80rem, with 1rem side padding (2rem from sm).
- Section padding is 6rem, rising to 8rem from sm.
- The header is sticky at 4rem high, solid night (a translucent header read as gray boxes behind text over light sections).
- Featured work runs as full-width tiles (12-column grid from lg, text 5 / devices 7, alternating sides). Tiles alternate dark and light.
- Other work is a 1/2/3-column grid. The first card spans two columns when the count is odd, and the last card fills the trailing gap at lg.
- Breakpoints are Tailwind defaults.
- Grids never overflow horizontally; the body clips x.

## Elevation & Depth

Surfaces are flat. Depth belongs only to devices.

**Shadow Vocabulary**
- `0 40px 80px -30px rgb(0 0 0 / .55)`: browser frames.
- `0 30px 60px -20px rgb(0 0 0 / .6)`: phone frames.
- A radial gold glow (`.glow`, 22% gold) sits behind hero devices only.

## Shapes

| Element | Radius |
|---|---|
| Section tiles | 2rem |
| Cards and panels | 1.75rem |
| Browser frames | 0.9rem |
| Inputs | 0.85rem |
| Buttons and chips | pill |
| Phones | about 2.2rem bezel, with a dynamic-island pill on portrait screens |

## Components

### Buttons
Calm pills, about 46px tall.
- **Gold:** the primary action on dark.
- **Dark:** the primary action on light.
- **Ghost light / Ghost:** secondary actions, drawn as a 1px inset ring.
- **Text link with chevron** (`.link-more`): tertiary actions.
- Pressed state scales to 0.98.

### Silk Hero (signature)
A full-viewport hero over a procedural WebGL2 shader (`WaveCanvas`): dark satin ribbons with micro-texture, lit from the upper right, drifting slowly.
- It renders at device resolution (capped at 2x DPR) and pauses off-screen and in hidden tabs.
- It flows continuously, also under reduced motion (owner's explicit request, 2026-12-11). Without WebGL2 the poster drifts slowly instead.
- WebP posters cut from the same shader (`/images/hero/waves-{1920,4k,mobile}.webp`) show until the first frame.
- Left and bottom night gradients keep the type legible.
- Type: a giant three-line stacked headline (clamp 3.25–8.75rem, last line gold), then the lede and CTAs, then a service marquee on a blurred strip.

### Device Duo (signature)
A browser frame with traffic lights and the host pill, plus a phone frame overlapping its bottom corner at 23% width. It flips sides on alternating tiles.

### Project Tile
A large rounded tile containing:
1. Title.
2. Kind and gold status line.
3. Summary.
4. Stack line in mute.
5. Primary button and "visit site" link.
6. The device duo.

### Project Card
A paper card. Its image stage shows a browser frame or a phone pair, cropped at the bottom edge. Below sit the title, kind, a 3-line summary and "İncele ›".

### Chips and Fields
Dark pills that fill with gold when selected. Inputs are on Night with a gold focus border and a 4px glow.

### Navigation
Monogram plus gold script name, muted links, language switch, and a small gold "Teklif iste" pill.

## Do's and Don'ts

### Do:
- **Do** show every project through real screenshots in browser and phone frames, at true aspect ratios.
- **Do** keep the gold script signature and the overlapping phone-on-browser composition.
- **Do** alternate night and white/paper bands.
- **Do** use #8b6b2e for gold text on light surfaces.
- **Do** gate entrance motion behind `prefers-reduced-motion: no-preference` (GSAP matchMedia). The hero silk waves are the one exception and always flow.

### Don't:
- **Don't** add a second accent color or gradient text.
- **Don't** put eyebrow labels above headings.
- **Don't** show prices, invented testimonials or fabricated counts.
- **Don't** use Great Vibes for anything but the signature.
- **Don't** add drop shadows to text cards; shadows belong to devices.
