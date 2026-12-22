---
name: Rekko
description: Marketing site for Rekko, the macro tracker whose targets follow your real progress and change only when you approve them.
colors:
  paper: "oklch(97.6% 0.011 88)"
  paper-teal: "oklch(96.4% 0.018 181)"
  paper-teal-deep: "oklch(92.8% 0.032 181)"
  label-white: "oklch(99.4% 0.016 84)"
  ink: "oklch(21% 0.025 170)"
  ink-soft: "oklch(31% 0.02 170)"
  muted: "oklch(49% 0.024 165)"
  rule: "oklch(86.5% 0.022 140)"
  rekko-teal: "oklch(69.5% 0.115 181)"
  rekko-teal-hover: "oklch(74% 0.11 181)"
  rekko-teal-ink: "oklch(21% 0.04 182)"
  deep-teal: "oklch(47% 0.09 182)"
  deep-teal-dark: "oklch(40% 0.08 183)"
  teal-mist: "oklch(89% 0.06 181)"
  night-band: "oklch(19% 0.022 182)"
  night-band-ink: "oklch(95% 0.012 181)"
  night-band-muted: "oklch(78% 0.02 181)"
  focus: "oklch(45% 0.1 182)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.75rem, 5vw + 1rem, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  hero:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.75rem, 2.8vw + 1rem, 4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, 2.5vw + 1rem, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.125rem, 0.35vw + 1rem, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  input: "10px"
  card: "14px"
  screen: "28px"
  pill: "999px"
spacing:
  3xs: "2px"
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
  4xl: "144px"
components:
  button-primary:
    backgroundColor: "{colors.rekko-teal}"
    textColor: "{colors.rekko-teal-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.rekko-teal-hover}"
    textColor: "{colors.rekko-teal-ink}"
  button-secondary:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "0 24px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.paper-teal}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "0 24px"
    height: "52px"
  button-small:
    typography: "{typography.label}"
    padding: "0 16px"
    height: "44px"
  label:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "24px"
  price-card:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "40px"
  screen:
    backgroundColor: "{colors.night-band}"
    rounded: "{rounded.screen}"
  hero-panel:
    backgroundColor: "{colors.rekko-teal}"
    rounded: "{rounded.card}"
    padding: "40px"
  night-band:
    backgroundColor: "{colors.night-band}"
    textColor: "{colors.night-band-ink}"
---

# Design System: Rekko

## Overview

**Creative North Star: "The Kitchen Counter Log"**

The site is a notebook lying beside the plate. Warm paper, a few labelled cards, the phone propped up on a teal tray: practical things a person uses while eating and cooking, not a showroom. Everything on the page is something real from the app (its screens, its numbers, its check-in) set down on the counter and labelled in plain words.

The brand teal is the one loud colour, used the way the app uses it: on the main action and on the panel that holds the phone. Everything else is paper, ink and quiet teal-tinted greys. Type is a firm grotesque for headings and a friendly sans for reading, never a costume. The page keeps still, except for one moment: the weekly check-in loop drawing itself closed.

It must never look like a dark tech startup (black, neon, AI sparkles), a diet brand (bubbly pastels, before and after), a generic SaaS template (white cards, grey borders, a blue accent, an icon tile on every row) or a fitness poster (all-caps, black and red).

**Key Characteristics:**
- Warm paper ground, ink text, one brand teal.
- Real app screens as the imagery, each in a rounded phone-screen frame on a soft shadow.
- Labels: small white cards with a dashed rule under a quiet header line.
- Lifted objects on a flat page.
- One authored motion: the check-in loop closing.

## Colors

Warm paper and deep green-black ink, with Rekko teal reserved for action and the hero.

### Primary
- **Rekko Teal** (oklch(69.5% 0.115 181), #2BB5A3): the app's own brand colour. Primary button fill and the hero panel behind the phone. Text on it is always Rekko Teal Ink.
- **Rekko Teal Ink** (oklch(21% 0.04 182)): text and icons on Rekko Teal.
- **Deep Teal** (oklch(47% 0.09 182)): the readable teal. Loop arrows and the dashed return path, the outline that marks "You approve" and the yearly price card, link underlines, small accent text.
- **Deep Teal Dark** (oklch(40% 0.08 183)): accent text on tinted grounds, and the base edge of the pressed primary button.

### Neutral
- **Paper** (oklch(97.6% 0.011 88)): the page ground.
- **Teal Paper** (oklch(96.4% 0.018 181)) and **Deep Teal Paper** (oklch(92.8% 0.032 181)): tinted section bands (check-ins, pricing) and hover fills.
- **Label White** (oklch(99.4% 0.016 84)): labels, price cards, secondary buttons.
- **Ink** (oklch(21% 0.025 170)): headings and body text. **Soft Ink** (oklch(31% 0.02 170)) for secondary body. **Muted** (oklch(49% 0.024 165)) for label headers, notes and captions.
- **Rule** (oklch(86.5% 0.022 140)): hairlines and dashed rules.
- **Night Band** (oklch(19% 0.022 182)): the dark coach section and the frame behind phone screens, with **Night Band Ink** and **Night Band Muted** for its text. Links on it use **Teal Mist** (oklch(89% 0.06 181)).

### Named Rules
**The One Loud Colour Rule.** Rekko Teal appears on the primary action and the hero panel only. Everywhere else teal is Deep Teal, at line or text weight.

**The Tinted Neutral Rule.** Greys lean green-teal (hue 140 to 182). Never a cold blue-grey, never pure black or white.

## Typography

**Display Font:** Schibsted Grotesk 700, a firm newspaper grotesque that sets headlines like a headline.
**Body Font:** Instrument Sans 400 and 500, warm and easy to read at length.

No monospace anywhere: numbers use tabular figures in the body face.

### Hierarchy
- **Display** (700, clamp 2.75 to 5.25rem, line-height 1.05, tracking -0.03em): inner page heads.
- **Hero** (700, clamp 2.75 to 4rem, line-height 1.02): the home headline, one sentence per line.
- **Section** (700, clamp 2 to 3.5rem): section heads, at most 30 characters wide.
- **Title** (700, clamp 1.25 to 1.625rem, line-height 1.2): card and step titles.
- **Lead** (400, clamp 1.125 to 1.375rem, line-height 1.45, max 52ch): the sentence under a head.
- **Body** (400, 1rem, line-height 1.55, max 65ch).
- **Label** (500, 0.875rem): label headers, notes, captions. Sentence case, never tracked capitals.

**The Two Faces Rule.** Two families only. Headings one weight (700) and one colour; never an italic or coloured word inside a heading.

## Layout

- Container capped at 1440px and centred, gutters 64px, 24px under 60rem, 16px under 40rem. At 1920 the gutters grow; the measure and grids do not.
- 32px column gap (16px on phones). Section gaps 144px (96px, then 72px on smaller screens).
- The hero fills the first screen: copy on 5 parts, the teal panel with the phone on 7.
- Spacing comes from the scale (2 to 144px); groups tight, sections far apart.
- Breakpoints: 60rem (two columns become one, nav tightens) and 40rem (phone: nav scrolls sideways on one line, screens shrink to 260 to 280px).

## Elevation & Depth

The page is flat; objects on it are lifted. Phone screens, labels and price cards sit on soft, offset shadows, like things set down on a counter. Sections never float.

**Shadow Vocabulary:**
- **Card** (`0 1px 2px oklch(30% 0.03 165 / 0.08), 0 24px 48px -24px oklch(40% 0.08 165 / 0.35)`): labels, price cards.
- **Lift** (`0 1px 1px …, 8px 18px 28px -14px …, 18px 40px 60px -30px …`): phone screens, and help cards on hover.
- **Moulded button** (inset 1px highlight, 1px edge, 3px solid base below): buttons stand 3px proud and sink 3px when pressed.

**The Elevation Once Rule.** An element gets a shadow or a border, never both under a wide shadow.

## Shapes

- 28px radius for phone screens (matching the device corner), 14px for cards, panels and trays, 10px for buttons and labels, pills only for small tags.
- Dashed hairlines mark "label" structure: under a label header, the loop's return path.
- No side stripes on boxes; emphasis is a full 2px Deep Teal outline.

## Components

### Buttons
Moulded and tactile: they stand on a 3px base and press down into it.
- **Primary:** Rekko Teal fill, Rekko Teal Ink text, 52px tall, 10px radius, 24px side padding. Hover lightens to Rekko Teal Hover. Active sinks 3px.
- **Secondary:** Label White with a Rule edge. Hover Teal Paper.
- **Ghost:** transparent with a Muted 1px inset edge (Night Band Muted on the dark band).
- **Small:** 44px tall, label type.
- Focus: 2px Focus outline, 3px offset, instant. Disabled: 55% opacity, no press.

### Label (signature)
The check-in card: Label White, 10px radius, 24px padding, Card shadow. A header line in label type with two ends (a number or name on the left, a role on the right) over a dashed Rule, then the content. Used for the hero's "Weekly check-in" card (never over the phone: beside it on wide screens, centred below it, at most 340px wide, at 60rem and narrower), the loop steps and the import checklist.

### Check-in loop (signature)
Three labels in a row joined by Deep Teal arrows, with a dashed Deep Teal return path under them labelled "Once a week, the loop runs again". "You approve" is outlined in Deep Teal. Its motion: steps rise in order (560ms, 420ms apart), arrows draw (360ms), the return path draws back (760ms). Plays once; fully drawn with reduced motion or no scripts. The only other motion on the site is the hero video (see Phone screen), which loops until the visitor pauses it.

### Phone screen
Real app screenshots, 660x1434 WebP (energy-balance is an older 640x1327 crop), in a 28px-radius frame with the Lift shadow on a Night Band backing. Each is a named slot (`data-shot`) replaceable by one file; `?slots` in the URL labels them. The hero phone is a muted, looping video of the weekly check-in in the same frame, with no visible controls. Clicking or tapping it, or pressing Enter or Space when it has focus, pauses or plays it. Visitors who prefer reduced motion see its poster frame until they select it.

### Tray and hero panel
The phone sits on a surface: the hero uses a solid Rekko Teal panel; the logging section a softer teal tray with an inner highlight. On the tray, the meal photo the logger analysed sits beside the phone as a print: Label White border, Card shadow, tilted 4 degrees, captioned "Your photo". It never overlaps the phone; on narrow screens it stacks above it, tilted 2 degrees.

### Price card
Label White, 14px radius, 40px padding, Card shadow. Price in lining tabular figures, period on its own line. The yearly card carries the Deep Teal outline and a small pill tag.

### Navigation
Edge-aligned header: icon and wordmark left, text links and a small primary button right. Links are body type in Soft Ink; hover and current page get a Deep Teal underline (2px for current).

### Night band
The coach section on Night Band, with Night Band Ink headings and Teal Mist links.

## Do's and Don'ts

### Do:
- **Do** use real app screens as the imagery, in the phone-screen frame.
- **Do** keep Rekko Teal (#2BB5A3) for the primary action and the hero panel, with Rekko Teal Ink text on it.
- **Do** use the Label pattern (header line, dashed rule) for small structured facts.
- **Do** write labels in sentence case, Instrument Sans 500 at 0.875rem.
- **Do** give every animation a reduced-motion fallback and keep content visible without scripts.
- **Do** keep the check-in loop the only scroll-triggered motion.

### Don't:
- **Don't** drift toward a dark tech startup look: black grounds, neon gradients, AI sparkles.
- **Don't** drift toward diet-brand pastels or before-and-after styling.
- **Don't** fall back on the generic SaaS template: white cards with grey borders, a blue accent, an icon tile on every row.
- **Don't** use fitness-poster styling: all-caps type, black and red.
- **Don't** add eyebrows, tracked capitals, monospace labels or middle-dot meta strings.
- **Don't** fade every section in on scroll, or add a second scroll animation.
- **Don't** put a shadow and a border on the same element, or a stripe down one side of a box.
