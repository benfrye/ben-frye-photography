# Ben Frye Photography - Style Guide

## Design Philosophy
Clean, modern, and minimal aesthetic that puts photography first. Professional yet approachable, with sophisticated typography and subtle interactions.

## Typography

### Primary Font Stack
**Heading Font**: Inter (Google Fonts)
- Modern, clean sans-serif
- Excellent readability at all sizes
- Professional and contemporary

**Body Font**: Inter (Google Fonts)
- Same family for consistency
- Multiple weights available
- Great for both display and text

### Font Weights & Usage
- **100 (Thin)**: Large hero titles, artistic emphasis
- **300 (Light)**: Section headings, subtitles
- **400 (Regular)**: Body text, navigation
- **500 (Medium)**: Buttons, emphasis text
- **600 (Semibold)**: Strong emphasis, CTAs

### Typography Scale
- **Hero Text**: 4rem-6rem (64px-96px) - Ultra thin
- **Section Headers**: 2rem-3rem (32px-48px) - Light
- **Subheadings**: 1.25rem-1.5rem (20px-24px) - Regular
- **Body Text**: 0.875rem-1rem (14px-16px) - Regular
- **Small Text**: 0.75rem-0.875rem (12px-14px) - Regular
- **Navigation**: 0.875rem (14px) - Medium

## Color Palette

### Primary Colors
- **Pure White**: #FFFFFF - Main background
- **Warm White**: #FAFAFA - Subtle background variation
- **Light Gray**: #F5F5F5 - Section backgrounds

### Text Colors
- **Primary Text**: #1F2937 - Dark gray, not pure black
- **Secondary Text**: #6B7280 - Medium gray
- **Subtle Text**: #9CA3AF - Light gray
- **Muted Text**: #D1D5DB - Very light gray

### Accent Colors
- **Primary Accent**: #111827 - Near black for CTAs
- **Secondary Accent**: #374151 - Dark gray for hover states
- **Border Color**: #E5E7EB - Light borders
- **Subtle Border**: #F3F4F6 - Very light borders

## Spacing System
Following 8px grid system:
- **xs**: 4px
- **sm**: 8px  
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px
- **4xl**: 96px

## Component Styles

### Navigation
- Background: White with 90% opacity + backdrop blur
- Text: #374151 (medium gray)
- Hover: #6B7280 (lighter gray)
- Border: 1px solid #F3F4F6

### Buttons
**Primary Button**:
- Background: #111827
- Text: White
- Hover: #374151
- Padding: 12px 32px
- Font: Inter Medium, 14px
- Letter spacing: 0.5px

**Secondary Button**:
- Background: Transparent
- Border: 1px solid #D1D5DB
- Text: #374151
- Hover border: #9CA3AF
- Same padding and font as primary

### Cards
- Background: White
- Shadow: Subtle (0 1px 3px rgba(0,0,0,0.1))
- Border radius: 2px (minimal)
- Padding: 32px

### Images
- Default: Grayscale filter
- Hover: Remove grayscale, slight scale (1.05)
- Transition: 500ms ease-in-out
- Border radius: 2px (minimal)

## Effects & Transitions

### Hover Effects
- Duration: 300ms for UI elements, 500ms for images
- Easing: ease-in-out
- Grayscale to color for photos
- Subtle scale for interactive elements

### Layout
- Max width: 1152px (6xl)
- Padding: 16px mobile, 24px desktop
- Grid gaps: 32px

## Photography Display

### Portfolio Grid
- 3 columns on desktop
- 1 column on mobile
- Equal height images (320px)
- 32px gaps between items

### Print Shop
- Cards with subtle shadows
- Product images: 320px height
- Pricing in clean, aligned format
- Clear hierarchy

## Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

## Implementation Notes

### Font Loading
- Use Google Fonts CDN for Inter
- Include weights: 100, 300, 400, 500, 600
- Add font-display: swap for performance

### Accessibility
- Minimum contrast ratio: 4.5:1
- Focus states for all interactive elements
- Semantic HTML structure
- Alt text for all images

### Performance
- Optimize images for web
- Lazy loading for portfolio images
- Minimal use of heavy effects