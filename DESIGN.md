# Design Brief

## Direction

**ovel.io Creator Storefront** — A clean, modern marketplace platform enabling independent creators to showcase and sell products with one-tap purchasing, refined micro-interactions, and mobile-first design. Prioritizes smooth loading states, polished transitions, and intuitive collection/sharing affordances.

## Tone

Refined minimalism with warm accents — intentionally approachable and premium without coldness or austerity, balancing creator trust with ease of purchase. Interactions emphasize smoothness and tactile feedback.

## Differentiation

Spacious, card-based layout with warm amber CTAs, refined micro-interactions (button state transitions, hover effects), skeleton loading states, and dedicated collection/sharing surfaces create a premium storefront feel distinct from generic SaaS dashboards.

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

Card-based surfaces with subtle shadows (shadow-card: 2px, shadow-elevated: 4px) — no gradients, no atmospheric effects, clarity prioritized over decoration. Hover states elevate with gentle scale and shadow transitions.

## Structural Zones

| Zone         | Background           | Border           | Notes                                              |
| ------------ | -------------------- | ---------------- | -------------------------------------------------- |
| Header       | bg-card border-b     | border-border    | Creator profile, nav, sticky on scroll             |
| Hero         | bg-background        | —                | Full-bleed or image section (optional)             |
| Content      | bg-background        | —                | Product grid + collections (2-col mobile, 3-col desktop) |
| Collections  | bg-muted/40 border   | border-border    | Organized product groupings with header            |
| Share        | bg-muted/20          | border-border    | Social buttons and referral links row              |
| Footer       | bg-muted/20 border-t | border-border    | Links, copyright, minimal                          |

## Spacing & Rhythm

Spacious default (gap-6 between sections), grouped at gap-4 within card content, micro-spacing gap-2 for badge/label clusters; single-column stacked on mobile (sm) with full-width CTAs. Touch targets min 44×44px.

## Component Patterns

- Buttons: `btn-primary` (amber bg, white text, scale-95 on active), `btn-ghost` (transparent, muted hover)
- Cards: `card-elevated` (white bg, subtle shadow, rounded-lg, border-border), `card-interactive` (hover shadow + scale on text, interactive cursor)
- Badges: `product-badge` (muted bg, uppercase label, full rounded, compact padding)
- Forms: `input-field` (focus ring on primary color), error/success states via `form-error`/`form-success`
- Skeletons: `skeleton` + `skeleton-text` + `skeleton-avatar` with pulse animation
- Collections: `collection-header` (muted bg with title/count), `collection-grid` (responsive product cards inside)
- Social Share: `social-share-button` (icon + label, muted bg, hover state)

## Motion

- Loading: Cards fade in staggered (opacity animation, 200ms each, 100ms offset); skeleton pulse at 75% opacity
- Entrance: Product cards use `slide-in-up` (0.4s, gentle curve); collections fade in with offset delay
- Hover: Primary buttons opacity-90, cards scale-105 on image hover, collection cards shift shadow
- States: Form inputs focus ring (primary color, 2px), success/error inline messages fade in (0.2s)
- Decorative: `pulse-soft` and `glow` for loading states; smooth transitions via `transition-smooth` (0.3s ease-out cubic-bezier)

## Constraints

- Light-only (dark mode can be added later if requested)
- No gradients or layered transparencies — flat OKLCH tokens only
- Full-width CTAs on mobile (100% button width with padding)
- All interactive elements maintain 4.5:1 contrast minimum
- Touch targets minimum 44×44px; adequate padding around clickable areas
- Loading states use pulse animation (never spinners) for premium feel

## Signature Details

1. **Product cards**: Full-width CTA button with micro-interaction state transitions (hover opacity, active scale) deliver tactile premium feel
2. **Collection cards**: Organized product groupings with muted header and inline grid layout
3. **Social share row**: Icon buttons with labels, spaced naturally, encouraging effortless sharing without visual clutter
4. **Skeleton screens**: Pulse animation mimics loading data flow, smooth transitions when real content arrives
5. **Form validation**: Inline error messages with red accent, success states with teal accent, smooth fade transitions
