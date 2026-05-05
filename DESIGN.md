---
name: TestBank Design System
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#404a38'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#707a66'
  outline-variant: '#bfcab3'
  surface-tint: '#2f6c00'
  primary: '#2f6c00'
  on-primary: '#ffffff'
  primary-container: '#87e64b'
  on-primary-container: '#2b6400'
  inverse-primary: '#7fdd43'
  secondary: '#0055c8'
  on-secondary: '#ffffff'
  secondary-container: '#2a6eea'
  on-secondary-container: '#fefcff'
  tertiary: '#356667'
  on-tertiary: '#ffffff'
  tertiary-container: '#a5d8d8'
  on-tertiary-container: '#2d5f60'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9afa5d'
  primary-fixed-dim: '#7fdd43'
  on-primary-fixed: '#092100'
  on-primary-fixed-variant: '#225100'
  secondary-fixed: '#d9e2ff'
  secondary-fixed-dim: '#b1c5ff'
  on-secondary-fixed: '#001946'
  on-secondary-fixed-variant: '#00419d'
  tertiary-fixed: '#b9ecec'
  tertiary-fixed-dim: '#9dd0d0'
  on-tertiary-fixed: '#002020'
  on-tertiary-fixed-variant: '#1a4e4f'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
  action-green-hover: '#9CEE69'
  deep-teal: '#1A4200'
  soft-cream: '#DDEECC'
  text-primary: '#191919'
  text-secondary: '#707070'
  text-tertiary: '#404040'
  border-light: '#CCCCCC'
  surface-off-white: '#F9F9FB'
  surface-warm: '#FFF5ED'
  error-red: '#FF6B6B'
typography:
  display:
    fontFamily: Spline Sans
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: 0px
  h1:
    fontFamily: Spline Sans
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 48px
  h2:
    fontFamily: Spline Sans
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 54px
  h3:
    fontFamily: Spline Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 28px
  body:
    fontFamily: Lexend
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  button:
    fontFamily: Lexend
    fontSize: 15px
    fontWeight: '700'
    lineHeight: 22.5px
  nav:
    fontFamily: Lexend
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  label:
    fontFamily: Spline Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22.4px
  caption:
    fontFamily: Lexend
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  micro: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 44px
  section: 52px
  container-max: 1440px
---

# Design System Inspired by Envato Tuts+

## 1. Visual Theme & Atmosphere

The Envato Tuts+ design system embodies a modern, accessible, and educational aesthetic that prioritizes clarity and creative inspiration. It combines vibrant accent colors with a grounded neutral palette to create an energetic yet professional learning environment. The system emphasizes generous whitespace, clean typography, and subtle interactions that guide users through creative content discovery. The design reflects a balance between playful innovation and functional simplicity, inviting creatives from all skill levels into an expansive library of tutorials and resources.

**Key Characteristics**
- Energetic lime-green primary accent that conveys creativity and forward momentum
- Calm, spacious layout with intentional negative space
- Clean sans-serif typography prioritizing readability over embellishment
- Minimal shadow treatment for a lightweight, modern feel
- Accessibility-focused contrast ratios and clear interactive states
- Colorful accent accents (cyan, pink, coral) used sparingly for content highlights
- Neutral gray foundation supporting primary call-to-action elements

## 2. Color Palette & Roles

### Primary
- **Action Green** (`#87E64B`): Primary call-to-action buttons, promotional banners, and key engagement elements. Used for "Get unlimited creative assets" and premium tier highlights.
- **Light Green** (`#9CEE69`): Softer primary accent for hover states and secondary emphasis on primary actions.

### Accent Colors
- **Cyan** (`#AADDDD`): Vibrant accent used throughout UI for visual interest, creative asset cards, and neon overlays on imagery. Creates striking contrast with warm tones.
- **Deep Teal** (`#1A4200`): Dark green used for text hierarchies and subtle background fills in accent contexts.
- **Bright Blue** (`#035DD9`): Link colors and secondary interactive elements requiring distinction from primary green.
- **Soft Cream** (`#DDEECC`): Light tinted background for highlighted content sections or subtle section backgrounds.

### Interactive
- **Ghost Button Text** (`#707070`): Default text color for secondary buttons and ghost interactions.
- **Link Visited/Active** (`#191919`): Strong interactive text color for navigation links and active states.

### Neutral Scale
- **Text Primary** (`#191919`): Main body text, headings, and high-contrast labels.
- **Text Secondary** (`#707070`): Body copy, captions, and lower-hierarchy information. Dominant color in the system.
- **Text Tertiary** (`#404040`): Subtle text for helper copy and disabled states.
- **Pure Black** (`#000000`): Reserved for critical text, icons, and maximum contrast requirements.
- **Pure White** (`#FFFFFF`): Primary background color and text-on-dark surfaces.
- **Light Gray** (`#CCCCCC`): Dividers, borders, and subtle separation lines.

### Surface & Borders
- **Off-White** (`#F9F9FB`): Subtle background surface for form inputs and light content containers.
- **Warm Off-White** (`#FFF5ED`): Warm-tinted background surface used in newsletter or premium sections.

## 3. Typography Rules

### Font Family

**Primary**: PolySans Median
Fallback stack: `PolySans Median, system-ui, -apple-system, sans-serif`
Used for headings and high-impact content that requires personality and distinction.

**Secondary**: system-ui / sans-serif
Fallback stack: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
Used for body text, buttons, and interface labels requiring maximum clarity and efficiency.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|-----------------|-------|
| Display | PolySans Median | 48px | 600 | 48px | 0px | Hero titles, main page headers |
| Heading 1 | PolySans Median | 48px | 600 | 48px | 0px | Primary section headings |
| Heading 2 | PolySans Median | 36px | 600 | 54px | 0px | Secondary section titles |
| Heading 3 | PolySans Median | 18px | 600 | 28px | 0px | Card titles, subsection heads |
| Body | sans-serif | 15px | 400 | 24px | 0px | Standard body copy, descriptions |
| Button Label | sans-serif | 15px | 700 | 22.5px | 0px | Call-to-action and navigation buttons |
| Navigation | system-ui | 16px | 400 | 26px | 0px | Header navigation items |
| Input Label | PolySans Neutral | 14px | 400 | 22.4px | 0px | Form field labels and helpers |
| Caption | sans-serif | 14px | 400 | 20px | 0px | Small text, metadata, timestamps |
| Code | monospace | 13px | 400 | 20px | 0px | Code snippets and technical content |

### Principles

- **Hierarchy through weight**: PolySans Median at 600 weight provides distinction for headings; body uses 400 weight for legibility.
- **Consistent line heights**: Line height set to 1.5x or greater for readability; 48px headings use 1x line height for compactness.
- **Large button typography**: Button labels use 15px and 700 weight to ensure tap targets remain accessible.
- **Form clarity**: Input fields use slightly larger 16px in navigation contexts, 14px in form contexts for scanning efficiency.
- **Accessibility**: All body text maintains minimum 15px size; interactive elements never smaller than 14px.

## 4. Component Stylings

### Buttons

**Primary Button**
- **Background**: `#87E64B`
- **Text Color**: `#191919`
- **Font Size**: `15px`
- **Font Weight**: `700`
- **Font Family**: `sans-serif`
- **Padding**: `12px 24px`
- **Border Radius**: `6px`
- **Border**: `0px none`
- **Box Shadow**: `rgba(0, 0, 0, 0.1) 0px 5px 25px 0px`
- **Line Height**: `22.5px`
- **Hover State**: Background `#9CEE69`, shadow intensity increased
- **Active State**: Background `#1A4200`, text color `#FFFFFF`
- **Disabled State**: Background `#CCCCCC`, text color `#707070`, no shadow

**Secondary Button**
- **Background**: `rgba(0, 0, 0, 0)` (transparent)
- **Text Color**: `#707070`
- **Font Size**: `15px`
- **Font Weight**: `400`
- **Font Family**: `sans-serif`
- **Padding**: `12px 24px`
- **Border Radius**: `6px`
- **Border**: `1px solid #CCCCCC`
- **Box Shadow**: `none`
- **Line Height**: `24px`
- **Hover State**: Background `#F9F9FB`, border color `#404040`
- **Active State**: Border `1px solid #191919`, text color `#191919`
- **Focus State**: Outline `2px solid #035DD9`

**Ghost Button**
- **Background**: `rgba(0, 0, 0, 0)` (transparent)
- **Text Color**: `#707070`
- **Font Size**: `15px`
- **Font Weight**: `400`
- **Font Family**: `sans-serif`
- **Padding**: `0px`
- **Border Radius**: `0px`
- **Border**: `0px none`
- **Box Shadow**: `none`
- **Line Height**: `24px`
- **Hover State**: Text color `#191919`, text decoration underline
- **Active State**: Text color `#035DD9`

### Cards & Containers

**Content Card**
- **Background**: `#FFFFFF`
- **Text Color**: `#191919`
- **Padding**: `24px`
- **Border Radius**: `6px`
- **Border**: `0px solid #CCCCCC`
- **Box Shadow**: `rgba(0, 0, 0, 0.1) 0px 5px 25px 0px`
- **Font Size**: `15px`
- **Font Weight**: `400`
- **Line Height**: `24px`

**Asset Card (Image Grid)**
- **Background**: `#FFFFFF`
- **Padding**: `16px`
- **Border Radius**: `6px`
- **Border**: `0px`
- **Box Shadow**: `rgba(0, 0, 0, 0.1) 0px 5px 25px 0px`
- **Hover State**: Transform `scale(1.02)`, shadow intensity `rgba(0, 0, 0, 0.15) 0px 8px 30px 0px`

**Section Container**
- **Background**: `#FFF5ED` (warm sections) or `#FFFFFF` (neutral)
- **Padding**: `52px 32px`
- **Max Width**: `1440px`
- **Margin**: `0 auto`

### Inputs & Forms

**Search Input (Large Hero)**
- **Background**: `#FFFFFF`
- **Text Color**: `#404040`
- **Font Size**: `14px`
- **Font Weight**: `400`
- **Font Family**: `PolySans Neutral`
- **Padding**: `0px 0px 0px 48px` (icon on left)
- **Height**: `48px`
- **Width**: `450px`
- **Border Radius**: `6px`
- **Border**: `1px solid rgba(0, 0, 0, 0)` (no visible border)
- **Box Shadow**: `rgba(0, 0, 0, 0.1) 0px 5px 25px 0px`
- **Line Height**: `20px`
- **Focus State**: Border `1px solid #035DD9`, outline `none`
- **Placeholder Color**: `#707070`

**Search Input (Navigation)**
- **Background**: `#F9F9FB`
- **Text Color**: `#404040`
- **Font Size**: `14px`
- **Font Weight**: `400`
- **Font Family**: `PolySans Neutral`
- **Padding**: `9px 48px 9px 8px` (icon on right)
- **Height**: `40px`
- **Width**: `370px`
- **Border Radius**: `6px`
- **Border**: `0px none`
- **Box Shadow**: `none`
- **Line Height**: `22.4px`
- **Focus State**: Background `#FFFFFF`, box shadow `rgba(0, 0, 0, 0.1) 0px 5px 15px 0px`

**Text Input**
- **Background**: `#FFFFFF`
- **Text Color**: `#404040`
- **Font Size**: `16px`
- **Font Weight**: `400`
- **Font Family**: `PolySans Neutral`
- **Padding**: `12px 16px`
- **Height**: `48px`
- **Border Radius**: `6px`
- **Border**: `1px solid #CCCCCC`
- **Box Shadow**: `none`
- **Line Height**: `26px`
- **Focus State**: Border `1px solid #035DD9`, box shadow `0px 0px 0px 3px rgba(3, 93, 217, 0.1)`
- **Error State**: Border `1px solid #FF6B6B`, background `rgba(255, 107, 107, 0.05)`

### Navigation

**Header Navigation**
- **Background**: `#FFFFFF`
- **Text Color**: `#404040`
- **Font Size**: `16px`
- **Font Weight**: `400`
- **Font Family**: `system-ui`
- **Height**: `153px`
- **Width**: `100%`
- **Padding**: `0px 32px`
- **Border Radius**: `0px`
- **Border**: `0px solid #CCCCCC` (bottom)
- **Box Shadow**: `none`
- **Line Height**: `26px`

**Navigation Link (Active)**
- **Text Color**: `#191919`
- **Font Weight**: `600`
- **Padding**: `15px 15px`
- **Border Bottom**: `3px solid #87E64B`
- **Hover State**: Text color `#035DD9`, border bottom `3px solid #035DD9`

**Navigation Link (Inactive)**
- **Text Color**: `#707070`
- **Font Weight**: `600`
- **Padding**: `15px 15px`
- **Border Bottom**: `3px solid transparent`
- **Hover State**: Text color `#191919`, border bottom `3px solid #707070`

**Breadcrumb Link**
- **Text Color**: `#707070`
- **Font Size**: `15px`
- **Font Weight**: `400`
- **Padding**: `0px`
- **Text Decoration**: `none`
- **Hover State**: Text color `#035DD9`, text decoration `underline`

## 5. Layout Principles

### Spacing System

Base unit: `8px`

Spacing scale:
- **4px**: Micro spacing, icon padding, tight component gutters
- **8px**: Small component margins, tight spacing between elements
- **16px**: Standard component padding, comfortable margins
- **24px**: Card padding, section spacing, header margins
- **32px**: Horizontal page padding, component spacing
- **36px**: Section margins, layout rhythm
- **44px**: Large component padding
- **52px**: Major section vertical spacing
- **56px**: Full section vertical padding

**Usage Contexts**:
- **4px/8px**: Icon spacing, badge padding, tight list items
- **16px**: Button padding, input padding, list item margins
- **24px**: Card padding, section headers, medium content blocks
- **32px**: Horizontal container padding on desktop
- **52px/56px**: Hero sections, full-width section separations

### Grid & Container

**Max Width**: `1440px`
**Columns**: 12-column responsive grid system
**Desktop (1440px)**: Full-width 12 columns with 32px side padding
**Tablet (768px–1023px)**: 8 columns with 24px side padding
**Mobile (< 768px)**: 4 columns with 16px side padding

**Section Patterns**:
- Hero section: Full-width background with centered content container
- Feature section: Two-column layout on desktop, stacked on mobile
- Grid section: 3-column asset grid on desktop, 2 columns on tablet, 1 on mobile
- Content container: Maximum 1200px with 32px horizontal margin auto

### Whitespace Philosophy

Whitespace is treated as an active design element. The system uses consistent vertical rhythm of 52–56px between major sections, creating breathing room and visual hierarchy. Content cards maintain 24px internal padding, and outer sections use 32px horizontal margins. This generous spacing prevents cognitive overload and emphasizes content quality over density, supporting the educational positioning of the platform.

### Border Radius Scale

- **0px**: Navigation bars, full-width sections, tables
- **3.75px**: Subtle button and input variants (legacy)
- **4px**: Legacy buttons and tight components
- **6px**: Standard modern buttons, cards, input fields, container borders
- **12px**: Large modal windows, prominent cards
- **16px**: Extra-large CTAs, feature cards, brand elements

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (0) | No shadow | Navigation, flat UI sections, backgrounds |
| Subtle (1) | `rgba(0, 0, 0, 0.05) 0px 2px 8px 0px` | Disabled states, subtle cards |
| Default (2) | `rgba(0, 0, 0, 0.1) 0px 5px 25px 0px` | Primary cards, buttons, modals |
| Elevated (3) | `rgba(0, 0, 0, 0.15) 0px 8px 30px 0px` | Hover state cards, floating elements |
| High (4) | `rgba(0, 0, 0, 0.2) 0px 12px 40px 0px` | Modal overlays, tooltips, dropdowns |

**Shadow Philosophy**: The design system employs a restrained shadow approach that suggests subtle depth rather than dramatic layering. The primary shadow (`rgba(0, 0, 0, 0.1) 0px 5px 25px 0px`) is applied to interactive components like buttons and cards to provide tactile affordance without visual heaviness. Shadows intensify slightly on hover to signal interactivity. The system avoids hard shadows and multiple-layered shadows, maintaining a clean, modern aesthetic that prioritizes content readability over decorative depth.

## 7. Do's and Don'ts

### Do

- **Use primary green (`#87E64B`) for all primary call-to-action buttons** — reserving it exclusively for high-priority user actions ensures clear visual hierarchy.
- **Maintain 15px minimum font size for all body text** — ensures readability and accessibility across devices and viewing distances.
- **Pair cyan (`#AADDDD`) accents with content imagery** — adds creative energy without overwhelming neutral layouts.
- **Use consistent 24px padding in cards** — creates a harmonious, predictable internal spacing rhythm.
- **Apply the default shadow (`rgba(0, 0, 0, 0.1) 0px 5px 25px 0px`) to interactive components** — provides clear affordance without visual excess.
- **Stack sections with 52–56px vertical spacing** — maintains vertical rhythm and prevents cramped layouts.
- **Use PolySans Median at 600 weight exclusively for headings** — provides consistent visual distinction from body text.
- **Implement focus states with `2px solid #035DD9` outline** — ensures keyboard navigation accessibility.
- **Test all color combinations for 4.5:1 WCAG AA contrast** — particularly gray-on-white combinations.

### Don't

- **Avoid using secondary colors (#035DD9, #1A4200) as primary CTAs** — these should remain reserved for secondary actions and links.
- **Do not reduce font sizes below 14px for interactive elements** — compromises touch target accessibility and readability.
- **Don't apply multiple shadows to the same element** — undermines the clean, modern aesthetic; use single, consistent shadow treatment.
- **Avoid mixing PolySans and system-ui fonts in the same heading** — maintain font consistency within visual hierarchy blocks.
- **Don't use light gray text (#707070) on light backgrounds without sufficient contrast testing** — risks WCAG compliance failure.
- **Avoid applying custom border radius values outside the defined scale** — ensures predictable, cohesive visual language.
- **Don't place cyan accents directly adjacent without neutral separation** — creates visual noise; always buffer with whitespace or neutrals.
- **Avoid changing button weights arbitrarily** — primary buttons are always 700 weight; secondary buttons always 400 weight.
- **Don't exceed 1440px max-width in main content containers** — maintains optimal line length and readability.

## 8. Responsive Behavior

### Breakpoints

| Breakpoint Name | Width | Layout | Key Changes |
|-----------------|-------|--------|-------------|
| Mobile Small | 320px–479px | 4-column grid | 16px side padding, stacked layout, full-width cards |
| Mobile | 480px–767px | 4-column grid | 16px side padding, stacked sections, 1-column asset grid |
| Tablet | 768px–1023px | 8-column grid | 24px side padding, 2-column asset grid, side-by-side sections possible |
| Desktop | 1024px–1439px | 12-column grid | 32px side padding, 3-column asset grid, optimal multi-column layout |
| Desktop Large | 1440px+ | 12-column grid (capped) | 32px side padding, max-width `1440px` enforced with center margins |

**Layout Adjustments by Breakpoint**:
- Mobile: Hero text `36px`, navigation collapses to icon menu, search hidden in header
- Tablet: Hero text `42px`, navigation shows abbreviated labels, secondary actions move to dropdown
- Desktop: Full navigation displayed, dual-column content possible, sidebar layouts introduced

### Touch Targets

**Minimum size**: `48px × 48px` for all interactive touch targets (buttons, links, form controls)
**Spacing between targets**: Minimum `8px` horizontal/vertical gap to prevent accidental activation
**Button padding**: Minimum `12px` vertical × `24px` horizontal to achieve 48px minimum height
**Link padding**: Minimum `15px` vertical × `15px` horizontal for navigation items
**Icon buttons**: `40px × 40px` minimum with 8px internal padding for 24px icon
**Form fields**: `48px` height minimum; 14px font with 12px vertical padding
**Touch-friendly spacing**: Increase spacing to `16px` between major interactive areas on mobile

### Collapsing Strategy

**Desktop to Tablet (1024px)**:
- 3-column asset grid collapses to 2 columns
- Horizontal navigation remains visible but may abbreviate labels
- Side padding reduces from 32px to 24px
- Two-column content sections remain side-by-side
- Hero section text reduces from 48px to 42px

**Tablet to Mobile (768px)**:
- 2-column grid collapses to single column (4-column underlying, but full width)
- All multi-column sections stack vertically
- Navigation collapses to hamburger menu icon
- Hero section text reduces from 42px to 36px
- Search input width becomes 100% of container minus padding
- Horizontal padding reduces from 24px to 16px

**Mobile Optimization**:
- All sections 100% width (minus 16px × 2 padding)
- Vertical spacing reduces slightly: 32px instead of 52px between sections
- Images scale to full container width
- Font sizes remain constant (except display: 36px)
- Touch targets strictly enforced at 48px minimum

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA**: Action Green (`#87E64B`) — buttons, promotional elements
- **Secondary CTA**: Bright Blue (`#035DD9`) — links, secondary actions
- **Background**: Pure White (`#FFFFFF`) — primary content surface
- **Heading Text**: Text Primary (`#191919`) — main titles and hierarchy
- **Body Text**: Text Secondary (`#707070`) — standard copy and descriptions
- **Accent Accent**: Cyan (`#AADDDD`) — creative overlays, neon elements
- **Disabled/Muted**: Light Gray (`#CCCCCC`) — disabled states, dividers
- **Form Background**: Off-White (`#F9F9FB`) — input surfaces, subtle sections

### Iteration Guide

1. **Always use `#87E64B` for primary call-to-action buttons**; verify button padding is `12px 24px` and border-radius is `6px`.

2. **Apply consistent shadow `rgba(0, 0, 0, 0.1) 0px 5px 25px 0px` to cards, buttons, and interactive elements**; increase shadow intensity to `rgba(0, 0, 0, 0.15)` on hover.

3. **Maintain typography hierarchy through PolySans Median (headings, 600 weight) and system-ui (body, 400 weight)**; minimum body font size is `15px`.

4. **Use 24px padding internally in all cards**; wrap cards in 52px vertical spacing between sections.

5. **Ensure all interactive elements meet `48px × 48px` minimum touch target**; add `8px` spacing between touch targets on mobile.

6. **Test all text-on-background combinations for 4.5:1 WCAG AA contrast**; gray-on-white combinations require spot-checking.

7. **Collapse layouts at `768px` breakpoint: 3-column grids → 2-column; 2-column sections → stacked**; maintain 16px side padding on mobile.

8. **Implement focus states with `2px solid #035DD9` outline** for keyboard navigation accessibility; never remove outline without replacement.

9. **Reserve cyan (`#AADDDD`), deep teal (`#1A4200`), and cream (`#DDEECC`) accents for secondary visual interest**; do not use as primary buttons or call-to-action surfaces.

10. **Apply `6px` border-radius consistently across buttons, inputs, and cards**; avoid custom radius values outside the defined scale.