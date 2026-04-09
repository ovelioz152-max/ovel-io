# Design Brief

## Direction

**ovel.io Creator Storefront** — A clean, modern marketplace platform enabling independent creators to showcase and sell products with one-tap purchasing and mobile-first design.

## Tone

Refined minimalism with warm accents — intentionally approachable and premium without coldness or austerity, balancing creator trust with ease of purchase.

## Differentiation

Spacious, card-based layout with warm amber CTAs and precise micro-interactions (button state transitions) create a premium storefront feel distinct from generic SaaS dashboards.

## Color Palette

| Token      | OKLCH       | Role                           |
| ---------- | ----------- | ------------------------------ |
| background | 0.99 0.008 65 | Warm off-white base            |
| foreground | 0.18 0.02 50  | Deep charcoal text             |
| card       | 1.0 0.004 65  | Pure white product cards       |
| primary    | 0.58 0.18 65  | Warm amber (CTAs, brand)       |
| accent     | 0.6 0.15 170  | Teal highlight (success, rare) |
| muted      | 0.94 0.01 65  | Subtle backgrounds             |
| border     | 0.9 0.008 65  | Soft dividers                  |

## Typography

- Display: Space Grotesk — bold, geometric headings with tight tracking for hero and section titles
- Body: Figtree — warm humanist sans for paragraphs, labels, and UI text
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-4xl font-bold`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base leading-relaxed`

## Elevation & Depth

Card-based surfaces with subtle shadows (shadow-card: 2px, shadow-elevated: 4px) — no gradients, no atmospheric effects, clarity prioritized over decoration.

## Structural Zones

| Zone    | Background         | Border           | Notes                                     |
| ------- | ------------------ | ---------------- | ----------------------------------------- |
| Header  | bg-card border-b   | border-border    | Creator profile, nav, sticky on scroll    |
| Hero    | bg-background      | —                | Full-bleed or image section (optional)    |
| Content | bg-background      | —                | Product grid (2-col mobile, 3-col desktop) |
| Footer  | bg-muted/20 border-t | border-border    | Links, copyright, minimal                 |

## Spacing & Rhythm

Spacious default (gap-6 between sections), grouped at gap-4 within card content, micro-spacing gap-2 for badge/label clusters; single-column stacked on mobile (sm) with full-width CTAs.

## Component Patterns

- Buttons: `btn-primary` (amber bg, white text, scale-95 on active, no outline)
- Cards: `card-elevated` (white bg, subtle shadow, rounded-lg, border-border)
- Badges: `product-badge` (muted bg, uppercase label, full rounded, compact padding)

## Motion

- Entrance: Cards fade in staggered (opacity animation, 200ms each, 100ms offset)
- Hover: Primary buttons shift opacity to 0.9, link underlines fade in (150ms smooth)
- Decorative: None — clarity over animation

## Constraints

- No dark mode (light-only for now, can add later)
- No gradients or layered transparencies — flat tokens only
- Full-width CTAs on mobile (100% button width with padding)
- All interactive elements maintain 4.5:1 contrast minimum

## Signature Detail

Product card full-width CTA button with micro-interaction: state transitions (hover opacity, active scale) deliver tactile premium feel without decoration — typographic + spatial precision over visual noise.
