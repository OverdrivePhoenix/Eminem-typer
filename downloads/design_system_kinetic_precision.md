---
name: Kinetic Precision
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f2f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c9ac'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9379'
  outline-variant: '#444933'
  surface-tint: '#abd600'
  primary: '#ffffff'
  on-primary: '#283500'
  primary-container: '#c3f400'
  on-primary-container: '#556d00'
  inverse-primary: '#506600'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#ffffff'
  on-tertiary: '#303030'
  tertiary-container: '#e4e2e1'
  on-tertiary-container: '#656464'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: JetBrains Mono
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  typing-area:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.05em
  typing-area-mobile:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.5'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  container-max: 1100px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 64px
---

## Brand & Style
The design system is centered on the concept of "Flow State"—the intersection of rhythm, speed, and absolute focus. Targeted at developers, writers, and competitive typists, the visual language prioritizes high-performance utility over decorative flourish.

The aesthetic follows a **Technical Minimalism** approach. It leverages a dark-mode-only interface to reduce eye strain during high-intensity sessions. Elements are defined by sharp edges, thin 1px borders, and generous "darkspace" to ensure the user’s peripheral vision is never distracted from the central typing line. The emotional response is one of surgical precision and clinical efficiency.

## Colors
The palette is engineered for maximum contrast where it matters. 
- **Primary (Cyber Lime):** Reserved exclusively for active states, the blinking cursor, and successful performance metrics. It serves as the "pulse" of the application.
- **Surface Tiers:** The background is a deep `#0A0A0A` to ensure the OLED blacks provide a true void. Secondary and tertiary grays are used for structural borders and inactive UI elements.
- **Semantic States:** Error states use a high-chroma red (`#FF3333`), while "ghost" text (text yet to be typed) uses a mid-range gray to maintain legibility without competing for attention.

## Typography
This design system utilizes **JetBrains Mono** across all levels to ensure a strict character grid. In a rhythm-based typing environment, predictable character widths are essential for visual tracking. 

- **Typing Area:** Uses a specialized 32px size with increased letter spacing to ensure each glyph is distinct.
- **Data Metrics:** Headlines are bold and tightly tracked to feel like high-performance instrumentation.
- **Labels:** Always uppercase with wide tracking for a technical, "blueprint" feel.

## Layout & Spacing
The layout adheres to a **Fixed Central Axis**. Content is horizontally centered to keep the user's focal point consistent. 

- **The Focus Zone:** The main typing area is vertically centered on the screen, with a maximum width of 1100px to prevent excessive eye travel.
- **Spacing Rhythm:** Based on a 4px baseline grid. Padding within components is kept tight, while the space between major sections (e.g., Header, Typing Area, Stats) is expansive to create a sense of calm.
- **Responsive Behavior:** On mobile, the layout collapses to a single column, and the typing area font size scales down to 24px to ensure lines do not wrap mid-word.

## Elevation & Depth
In this design system, depth is achieved through **Tonal Layering** rather than shadows. 
- **Base Level:** `#0A0A0A` (The Canvas).
- **Raised Level:** `#1A1A1A` with a 1px border of `#333333`. This is used for cards and input containers.
- **Active State:** No shadow is used; instead, an element gains a 1px border of the Primary color (Cyber Lime) to indicate focus.
- **The "Ghost" Effect:** To represent depth in data visualizations, low-opacity fills (10-15%) of the primary color are used behind sparklines to create a subtle glow without breaking the minimalist aesthetic.

## Shapes
The shape language is strictly **Sharp (0px)**. All containers, buttons, and input fields use right-angled corners. This reinforces the "technical/code" aesthetic and aligns with the monospaced typographic grid. Circular elements are permitted only for status indicators (e.g., live connection pings) to provide a single point of organic contrast against the rigid grid.

## Components
- **Input Area:** A borderless field where the only active indicator is a 2px-wide Cyber Lime vertical bar (the cursor). Incorrect characters are highlighted with a subtle red underline.
- **Buttons:** Low-profile, 1px bordered boxes. On hover, the background fills with the Primary color and the text flips to the background color.
- **Metrics Chips:** Minimalist pairs of `Label` + `Value`. Labels are small, gray, and uppercase; Values are Primary color and larger.
- **Sparklines:** 1px width lines used for WPM (Words Per Minute) tracking. No axes or grids are shown—only the raw data trend.
- **Progress Bar:** A 2px high horizontal line at the very top of the Typing Area that fills from left to right in the Primary color as the user nears completion.
