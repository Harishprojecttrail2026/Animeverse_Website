---
name: AnimeVerse
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e7bdb2'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#ad887e'
  outline-variant: '#5d4038'
  surface-tint: '#ffb5a0'
  primary: '#ffb5a0'
  on-primary: '#601400'
  primary-container: '#ff5625'
  on-primary-container: '#541100'
  inverse-primary: '#b12d00'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#929090'
  on-tertiary-container: '#2a2a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a0'
  on-primary-fixed: '#3b0900'
  on-primary-fixed-variant: '#872000'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-margin-mobile: 20px
  container-margin-desktop: 64px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered for a high-energy, immersive anime streaming and community ecosystem. It balances the cinematic intensity of modern shonen aesthetics with the sleek, functional requirements of a digital platform. The brand personality is bold, youthful, and unapologetically vibrant, aiming to evoke the excitement of a series premiere.

The visual style follows a **High-Contrast / Bold** direction, utilizing deep obsidian surfaces and explosive orange accents to create a "power-on" effect. This is paired with modern, tech-forward typography and fluid transitions that mimic the dynamic motion found in high-quality animation. The interface acts as a dark theater, ensuring content (anime key art and community media) remains the undisputed protagonist.

## Colors

The color strategy is built on a "Neon Noir" foundation. The background is a pure, deep black (`#0a0a0a`) to maximize contrast and eliminate bezel-distraction on OLED screens. The primary action color is a vibrant, saturated orange (`#ff4500`), representing energy and fire.

Secondary elements use pure white for high legibility against dark backgrounds, while tertiary surfaces use a slightly elevated dark gray (`#1a1a1a`) to define containers and interactive cards. Semantic colors (success, error, warning) should be used sparingly but with high saturation to match the intensity of the primary palette.

## Typography

Typography is a dual-force system. For headings, we use **Sora**—a geometric sans-serif with a technical, futuristic edge that captures the "Orbitron" spirit while maintaining superior digital clarity. Headlines should be set with tight tracking and heavy weights to create a sense of impact.

For body text and long-form community discussions, we use **Inter**. Its neutral, highly legible glyphs provide a necessary "rest area" for the eyes amidst the high-contrast environment. Labels and metadata should utilize Inter in semi-bold weights with slight letter spacing and uppercase styling to evoke a technical, "HUD-like" interface.

## Layout & Spacing

The layout utilizes a 12-column fluid grid for desktop and a 4-column grid for mobile. To maintain the cinematic feel, we use generous vertical spacing and wide margins on desktop to let the key art "breathe."

The spacing rhythm is strictly based on an 8px scale. Component internal padding should favor horizontal breathing room (e.g., a button with 12px vertical and 24px horizontal padding). For the streaming experience, use a "Full Bleed" model for hero banners to create an edge-to-edge immersive effect, while community feeds should follow a centered, constrained column for better readability.

## Elevation & Depth

In a deep black environment, traditional shadows are ineffective. Instead, we use **Tonal Layering** and **Vibrant Outlines** to define hierarchy:

1.  **Level 0 (Base):** Deep black (#0a0a0a).
2.  **Level 1 (Cards/Surface):** Dark charcoal (#1a1a1a).
3.  **Level 2 (Interaction/Hover):** Subtle orange inner-glows or 1px borders using the primary color.

Depth is also communicated through "aura" effects—soft, low-opacity orange glows behind active elements (like the currently playing episode or a selected menu item) to simulate an energetic field.

## Shapes

The design system adopts a **Pill-shaped (Level 3)** roundedness. This "Round Twelve" approach softens the aggressive contrast of the color palette, making the interface feel modern and premium.

*   **Buttons:** Always full-pill (rounded-full).
*   **Media Cards:** Use `rounded-xl` (1.5rem / 24px) to frame anime art elegantly.
*   **Input Fields:** Use `rounded-lg` (1rem / 16px) for a comfortable, modern look.
*   **Avatars:** Always circular to distinguish users from content.

## Components

### Buttons
Primary buttons are solid Vibrant Orange with white or black text, featuring a subtle outer glow on hover. Secondary buttons use a transparent background with a 2px white or orange border.

### Media Cards
Cards are the core of the experience. They should feature high-quality vertical poster art with a subtle gradient overlay at the bottom to house titles and "New Episode" badges. Use a slight scale-up transform (1.05x) on hover to create a tactile feel.

### Chips & Badges
Used for genres (e.g., Shonen, Isekai) or status (e.g., Dub, Sub). These should be small, pill-shaped, and use the tertiary background with white text to avoid competing with primary actions.

### Community Feed
Posts should utilize a clean, card-based layout with high-contrast Inter typography. Use the primary orange for hashtags and user mentions to tie the community back to the brand identity.

### Navigation (HUD)
The navigation bar should be semi-transparent with a heavy backdrop-blur (Glassmorphism effect) to allow content to scroll underneath while maintaining the dark, obsidian aesthetic.