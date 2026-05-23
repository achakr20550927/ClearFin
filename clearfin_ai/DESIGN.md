---
name: ClearFin AI
colors:
  surface: '#051424'
  surface-dim: '#051424'
  surface-bright: '#2c3a4c'
  surface-container-lowest: '#010f1f'
  surface-container-low: '#0d1c2d'
  surface-container: '#122131'
  surface-container-high: '#1c2b3c'
  surface-container-highest: '#273647'
  on-surface: '#d4e4fa'
  on-surface-variant: '#c3c5d7'
  inverse-surface: '#d4e4fa'
  inverse-on-surface: '#233143'
  outline: '#8d90a0'
  outline-variant: '#434654'
  surface-tint: '#b5c4ff'
  primary: '#b5c4ff'
  on-primary: '#00297a'
  primary-container: '#1a56db'
  on-primary-container: '#d4dcff'
  inverse-primary: '#1353d8'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#703eda'
  on-tertiary-container: '#e4d7ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b5c4ff'
  on-primary-fixed: '#00174d'
  on-primary-fixed-variant: '#003dab'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#051424'
  on-background: '#d4e4fa'
  surface-variant: '#273647'
typography:
  display-lg:
    fontFamily: DM Sans
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  code-md:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-caps:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

The design system is engineered for a high-fidelity, AI-powered financial intelligence platform. It evokes a sense of deep-tech reliability, precision, and modern sophistication. The visual narrative balances the "heavyweight" nature of financial data with the "weightless" speed of artificial intelligence.

The style is **Corporate Modern** with **Glassmorphic** accents. It utilizes a layered dark-mode architecture to establish hierarchy, using semi-transparent surfaces and subtle radial glows to indicate AI activity and focus areas. The aesthetic is clean and professional, avoiding unnecessary clutter to ensure the user's data remains the focal point.

## Colors

The palette is anchored in a deep navy spectrum to provide a stable, professional foundation. 

- **Primary & Secondary:** A high-contrast Blue and Cyan pairing represents intelligence and action. 
- **Functional Colors:** Success, Warning, and Danger colors are calibrated for high legibility against dark backgrounds, ensuring critical financial alerts are never missed.
- **Surface Strategy:** We use a three-tier dark elevation system (Background > Surface > Elevated) to create physical meaning in a digital space.
- **Neutral/Text:** Typography follows a strict hierarchy of #E2E8F0 for high-contrast reading and #64748B for de-emphasized metadata.

## Typography

This design system utilizes **DM Sans** for all primary interfaces to maintain a friendly yet geometric professional tone. **IBM Plex Mono** is reserved for financial data strings, transaction IDs, and AI-generated code snippets to provide a technical, high-precision feel.

- **Headings:** Bold and tight-set to command attention.
- **Body:** Generous line heights to ensure long-form financial documents remain readable.
- **Mono:** Used sparingly for "ground truth" data points.

## Layout & Spacing

The layout employs a **Fluid Grid** system based on an 8px baseline. 

- **Desktop:** 12-column grid with 24px gutters. Sidebars are fixed at 280px to maintain consistent navigation, while data tables and document viewers expand to fill the remaining space.
- **Tablet:** 8-column grid with 24px gutters. Sidebars collapse into icons or a hamburger menu.
- **Mobile:** 4-column grid with 16px margins. Vertical stacking is mandatory for all data cards.

Spacing is used to group related financial metrics. Larger 48px-80px gaps are used to separate distinct AI workflows from static document views.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** supplemented by **Ambient Glows**. 

1. **Floor (Background):** The deepest layer (#0F1B2D), used for the overall canvas.
2. **Plinth (Surface):** The primary container layer (#162337). Components here use the "Subtle" border.
3. **Lift (Elevated):** Interaction-ready components like cards and modals (#1C2D42). These utilize the "Visible" border.

**Glassmorphism:** AI-suggestion panels and dropdown menus use a backdrop blur (20px) with a 10% white tint to appear as if they are floating above the data. 

**Shadows:** Shadows are avoided in favor of inner glows and border treatments to keep the UI feeling crisp and technical rather than "fuzzy."

## Shapes

The shape language is primarily **Rounded (XL)** to soften the high-density data environment. 

- **Primary Containers:** 1rem (16px) corner radius for main cards and document containers.
- **Buttons & Inputs:** 0.75rem (12px) for a modern, approachable feel.
- **Tags & Chips:** Full pill-shape for distinct categorization.

The use of large radii (XL) creates a "software as a tool" feel, making the complex financial AI feel more like a consumer-grade, high-end experience.

## Components

- **Buttons:** Primary buttons use a subtle Cyan-to-Blue gradient. Secondary buttons are ghost-style with a "Visible Border" treatment. Transitions should be 200ms ease-in-out.
- **Input Fields:** Darker than the surface layer with a 1px "Visible Border" that glows Primary Blue on focus. Labels use the `label-caps` typography style.
- **Cards:** Use `surface_elevated` color. Include a subtle 1px top-highlight to simulate a light source from above.
- **Chips/Status:** Use low-opacity backgrounds (15%) of the functional color (e.g., Success) with high-opacity text.
- **Data Tables:** Zebra striping is discouraged. Use thin "Subtle" borders for row separation and `code-md` for numerical values.
- **AI Insights:** Specialized components with a `tertiary-purple` border-left accent and a faint radial background glow to distinguish AI-generated content from static data.