# SignalDesk design system

The look is engineered minimalism. A near white canvas, ink near black text, one
geometric sans at three weights, and a single hero mesh gradient as the only
ornament. Two radius scales live side by side on purpose. Elevation comes from a
stacked compound shadow, never a single heavy drop.

These tokens live in `src/index.css` as CSS variables. This file is the
reference.

## Principles

- One typeface, three weights (400, 500, 600). The display ceiling is 600.
- Sentence case headlines with tight negative tracking at display sizes.
- Near monochrome surfaces. Color shows up only in the hero gradient, the link
  blue, and the signal tier accents.
- 6px radius for controls and cards. Pill (9999px) only for marketing CTAs and
  badges. Never mix the two.
- Stacked shadow for cards: an 8 percent inset ring plus a 4 percent micro drop.

## Color

| Token | Value | Use |
|---|---|---|
| `--ink` | `#171717` | Headlines, body, primary button fill |
| `--on-ink` | `#ffffff` | Text on ink surfaces |
| `--body` | `#4d4d4d` | Secondary text |
| `--mute` | `#888888` | Low priority labels, placeholders |
| `--mute-strong` | `#999999` | Slightly stronger muted text |
| `--hairline` | `#eaeaea` | 1px borders and dividers |
| `--hairline-mid` | `#e0e0e0` | Stronger dividers |
| `--canvas` | `#ffffff` | Card surface |
| `--canvas-soft` | `#fafafa` | Page body |
| `--link` | `#0070f3` | Links and the event badge |
| `--error` | `#ee0000` | Errors and destructive actions |
| `--warning` | `#f5a623` | Caution and demo notices |

### Signal tiers

| Token | Value | Meaning |
|---|---|---|
| `--hot` | `#ee4444` | Score 70 to 100 |
| `--warm` | `#f5a623` | Score 40 to 69 |
| `--cold` | `#0070f3` | Score 0 to 39 |

### Hero gradient

A three stop radial bloom used at hero scale only: `--grad-warm-start #ff4d4d`
through `--grad-warm-mid #f9a825` to `--grad-cool-end #50e3c2`, dissolving into
the page background. Do not shrink it into buttons or icons. Treat it as one
object.

## Typography

Inter at weights 400, 500, 600 with `font-feature-settings: "ss01", "ss02"` for
geometric alternates.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Display xl | 48px | 600 | 48px | -2.28px |
| Display lg | 32px | 600 | 40px | -1.28px |
| Display md | 24px | 600 | 32px | -0.96px |
| Display sm | 20px | 600 | 28px | -0.6px |
| Body lg | 18px | 400 | 28px | 0 |
| Body md | 16px | 400 | 24px | 0 |
| Body sm | 14px | 400 | 20px | -0.28px |
| Caption | 12px | 400 | 16px | 0 |

## Spacing

Base unit is 4px. Tokens: `--s-xxs 4` `--s-xs 6` `--s-sm 8` `--s-md 12`
`--s-lg 16` `--s-xl 24` `--s-2xl 32` `--s-3xl 40` `--s-4xl 48` `--s-6xl 96`.

Cards sit at 16px interior padding. Sections breathe at 32px and up. Tight
interior, generous section rhythm is the consistent pattern.

## Radius

| Token | Value | Use |
|---|---|---|
| `--r-button` | 6px | Buttons, inputs, controls |
| `--r-card` | 6px | Cards |
| `--r-lg` | 12px | Larger callout panels |
| `--r-pill` | 9999px | Marketing CTA pills, badges, tier tags |

## Elevation

| Level | Shadow | Use |
|---|---|---|
| Flat | none | Hero, full bleed bands |
| Card | `rgba(0,0,0,0.08) 0 0 0 1px inset, rgba(0,0,0,0.04) 0 2px 2px 0` | Standard cards |
| Float | inset ring plus `rgba(0,0,0,0.08) 0 6px 16px -4px` | Dropdowns, hover lift |

## Components

- `navbar` 64px tall, hairline bottom border, brand left, tabs right.
- `hero` canvas soft band with the mesh gradient behind, display xl headline.
- `card` canvas surface with the stacked card shadow.
- `btn-primary` ink fill, 6px radius. `btn-pill` for hero scale CTAs only.
- `tag-hot` `tag-warm` `tag-cold` pill tags for signal tiers.
- `feed-item` activity rows with a status dot.
- `code` monospace block for CLI commands.
- `notice` left bordered callout, warning by default, green for success.

## Do and do not

- Do keep two radius scales separate: 6px for controls, pill for marketing.
- Do use the stacked shadow exactly. No single heavy drop.
- Do keep type in Inter at 400, 500, 600 only.
- Do not introduce accent colors outside this palette.
- Do not shrink the hero gradient into a small fill.
- Do not set body text at weight 600 or higher.
