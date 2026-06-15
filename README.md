# Kinetic Purple Design System

A Vite + React + TypeScript + Tailwind CSS v4 design system for the **Kinetic Purple** brand — "Guiding Data to Deeper Relationships."

Built on [shadcn/ui](https://ui.shadcn.com/) + Radix primitives, restyled with KP brand tokens (Cosmic Purple, Midnight Black, Aqua Charge, Magenta Mist, Light Blue, Blazing Coral) and brand typefaces (Nexa, Gotham, Montserrat, TT Fors Trial).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL to view the live component showcase.

To create a production build:

```bash
npm run build
```

## Project structure

```
src/
  app/
    App.tsx                 # Showcase shell — sidebar nav + all sections
    components/
      ui/                    # shadcn/ui primitives (button, dialog, table, etc.)
      *Showcase.tsx          # One file per design-system section
      Showcase.tsx           # Shared SectionHeader / Demo / SubLabel helpers
      BrandHero.tsx          # Hero section with logo + tagline
      ColorTokens.tsx        # Color palette + tints
      TypographyScale.tsx    # Type scale + typeface specimens
      SpacingTokens.tsx      # Spacing & radius scale
      LogoShowcase.tsx       # Logo lockups, clear space, do's/don'ts
      GraphicDeviceShowcase.tsx  # "Momentum K" arrow device & patterns
  assets/
    fonts/                   # Nexa, Gotham, Montserrat, TT Fors Trial
    logo/                    # Logo lockup variations (SVG/PNG)
    arrows/                  # "Momentum K" graphic device variations
  lib/
    kp-tokens.ts             # Shared brand constants (colors, fonts, gradients)
  styles/
    fonts.css                # @font-face declarations
    theme.css                # CSS custom properties (light + dark)
    tailwind.css             # Tailwind v4 entry
    index.css                # Combines the above
guidelines/
  Guidelines.md               # Brand & design usage guidelines
```

## Using the tokens

All colors, spacing, and radii are exposed as CSS custom properties in `src/styles/theme.css` (e.g. `--primary`, `--destructive`, `--chart-1`..`--chart-5`) and consumed by the `ui/` primitives automatically — change a variable and every component restyles.

Shared brand constants (color arrays, font stacks, gradients) live in `src/lib/kp-tokens.ts` and are imported across showcase components to avoid duplicating brand values.

## Brand guidelines

See [`guidelines/Guidelines.md`](guidelines/Guidelines.md) for color usage, typography rules, logo/clear-space requirements, and motion principles.
