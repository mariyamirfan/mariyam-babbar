# Design Brief — Cinematic Futuristic Portfolio

## Direction
Cinematic luxury portfolio for 14-year-old full-stack developer. Split-screen hero with animated left-side text panel and right-side visual mockup. Bento grid layouts, floating glassmorphic cards, 3D depth effects, premium animations. Theatrical staging with rich orange glow—startup founder aesthetic.

## Tone
Cinematic, premium, inviting. Futuristic without sci-fi excess. Theatrical storytelling. Celebrates youth + technical mastery.

## Color Palette
| Role | OKLCH | Usage |
|------|-------|-------|
| **Primary Orange** | 0.62 0.27 42 | Hero accent, buttons, glow (vivid, richer) |
| **Primary Orange Dark** | 0.74 0.24 42 | Dark mode primary, enhanced |
| **Background Light** | 0.99 0.008 0 | Light mode surfaces |
| **Background Dark** | 0.13 0.01 270 | Dark mode surfaces |
| **Card Light** | 1.0 0 0 | Light glass cards |
| **Card Dark** | 0.18 0.012 270 | Dark glass cards |
| **Accent Glow** | 0.62 0.27 42 | Glow, shadows, interactive states |

## Typography
| Context | Font | Size | Weight | Line-height |
|---------|------|------|--------|-------------|
| **Display** | Space Grotesk | 32–56px | 600–700 | 1.2 |
| **Body** | General Sans | 14–18px | 400–500 | 1.6 |
| **Mono** | JetBrains Mono | 12–14px | 400 | 1.5 |

## Structural Zones
| Zone | Height | Layout | Notes |
|------|--------|--------|-------|
| **Navbar** | 64px | Sticky glass | Logo, nav, dark toggle |
| **Hero** | 600–700px | Split-screen grid | Left: animated text, CTAs, badges. Right: visual mockup + floating UI |
| **About** | 500px | Bento grid | Journey cards, identity callouts |
| **Skills** | 600px | 3×3 bento | Glassmorphic skill cards, animated hover |
| **Projects** | 800px | Bold grid | 4 premium project cards, glowing borders, largest visual weight |
| **Achievements** | 500px | Stat badges | Animated counters, glowing badges |
| **Contact** | 600px | Form + links | Premium form, thank-you message |
| **Footer** | 100px | Minimal | Copyright, links |

## Spacing
- **Gap**: 24px (sections), 16px (cards), 12px (elements)
- **Padding**: 40–60px (hero/sections), 24px (cards), 16px (inputs)
- **Margin**: 64px (vertical), 32px (subsection), 12px (inline)

## New Utilities & Animations
| Class | Purpose |
|-------|----------|
| `.split-screen` | 2-column grid for hero (responsive) |
| `.split-screen-left` | Hero left panel—text, CTAs |
| `.split-screen-right` | Hero right panel—visual mockup |
| `.bento-grid` | Auto-fit responsive grid layout |
| `.bento-item` | Glassmorphic bento card |
| `.floating-card` | Elevated glass with depth + float animation |
| `.cinematic-section` | Deep padding, layered gradient background |
| `.parallax-layer` | will-change for parallax effects |
| `.futuristic-border` | Gradient border + glow inset/outset |
| `.neon-text` | Gradient text with glow |
| `.stat-badge-glass` | Compact glowing stat badge |
| `animate-scan-line` | Horizontal scan effect (2s) |
| `animate-glitch` | Subtle text glitch (0.5s) |
| `animate-magnetic-float-3d` | Complex float + rotateX (8s) |
| `animate-reveal-up` | Section slide-up reveal (0.8s) |
| `animate-counter-glow` | Pulsing achievement counter glow (2.5s) |
| `animate-bento-hover` | Bento card hover scale+depth (0.6s) |
| `animate-split-reveal` | Left-to-right reveal (1.2s) |

## Component Patterns
| Pattern | Style |
|---------|-------|
| **Glassmorphism** | backdrop-filter blur-md, border 1px gradient, bg oklch(1 0 0 / 0.6–0.8) |
| **Orange Buttons** | Gradient bg, white text, glow on hover, scale transform |
| **Glow Effect** | box-shadow: 0 0 Xpx oklch(0.62 0.27 42 / 0.3–0.7) |
| **Split-Screen Hero** | 2-col grid, left text/CTAs, right visual, responsive to 1-col |
| **Bento Grid** | auto-fit grid, varied spans (CSS Grid), hover scale+glow |
| **Project Cards** | Image + gradient overlay, glowing border, 2 CTAs, bold shadow |
| **Stat Badge** | Inline-flex, rounded pill, glowing border, centered counter |
| **Floating Cards** | Absolute positioning, animation float 4s, shadow depth |

## Motion & Choreography
| Motion | Duration | Usage |
|--------|----------|-------|
| **Fade In** | 0.6s | Page load |
| **Reveal Up** | 0.8s | Section entrance (new) |
| **Split Reveal** | 1.2s | Hero left/right reveal (new) |
| **Scan Line** | 2s | Futuristic overlay effect (new) |
| **Float** | 3–4s | Floating cards, ambient life |
| **Magnetic Float 3D** | 8s | Complex interactive float (new) |
| **Counter Glow** | 2.5s | Achievement pulsing (new) |
| **Bento Hover** | 0.6s | Card hover animation (new) |
| **Glitch** | 0.5s | Subtle text distortion (new) |

## Constraints
- Mobile-first: 375px–1920px responsive
- No page reload on form submit (thank-you toast)
- All project links are placeholders
- No external email backend required
- Dark/light toggle persists in localStorage
- Accessibility: WCAG AA, keyboard nav, focus states
- Smooth scroll throughout
- Animations respect prefers-reduced-motion

## Signature Details
Split-screen hero divides attention elegantly—left side anchors narrative + CTAs, right side dazzles with floating UI mockups + animated orange glow orbs creating theatrical depth. Bento grid unifies About, Skills layouts with consistent spacing + hover choreography. Projects section dominates visual hierarchy—largest cards, boldest glow, most interactive. Cinematic section backgrounds layer subtle gradients + scan-line effects for immersive feel. Parallax layers respond to scroll. Floating badges + counters celebrate achievements. Premium shadows throughout create 3D depth without excessive layering.
