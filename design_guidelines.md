# Jupho Performance Marketing Agency - Design Guidelines

## Design Approach
**Reference-Based Strategy**: Drawing inspiration from modern B2B SaaS and agency leaders (Linear, Stripe, Webflow) to create a clean, professional, results-driven aesthetic that establishes credibility and trust.

## Core Design Principles
- **Data-Driven Aesthetics**: Numbers, metrics, and results take visual prominence
- **Professional Minimalism**: Clean layouts that let content breathe
- **Action-Oriented**: Every section guides toward conversion
- **Trust Through Clarity**: Transparent communication of value and process

## Color Palette

**Base Colors:**
- Background: Pure white (#FFFFFF)
- Primary Text: Rich black (0 0% 10%)
- Secondary Text: Charcoal gray (0 0% 45%)

**Accent Colors:**
- Primary CTA: Deep indigo (235 85% 25%) - conveys trust and professionalism
- Hover/Active States: Brighter indigo (235 70% 35%)
- Success Highlights: Emerald green (150 65% 40%) - for metrics and results
- Subtle Borders: Light gray (0 0% 90%)

**Strategic Color Use:**
- CTAs use the indigo accent sparingly
- Success metrics highlighted with emerald touches
- Maintain 90% white space for breathing room

## Typography

**Font System** (Google Fonts):
- **Headings**: Inter (700, 600) - modern, professional SaaS aesthetic
- **Body**: Inter (400, 500) - excellent readability, clean
- **Accent/Numbers**: Space Grotesk (700) - distinctive for metrics

**Type Scale:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl font-bold
- Section Headers: text-3xl md:text-4xl lg:text-5xl font-bold
- Subsection Titles: text-xl md:text-2xl font-semibold
- Body Text: text-base md:text-lg leading-relaxed
- Metrics/Numbers: text-4xl md:text-5xl font-bold (Space Grotesk)

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 20, 24, 32
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-8 md:gap-12
- Content margins: mb-4, mb-8, mb-12

**Container Strategy:**
- Full-width sections: w-full with max-w-7xl mx-auto px-6 md:px-8
- Content-focused: max-w-4xl for text-heavy sections
- Grid layouts: 2-3 columns on desktop, single column mobile

## Component Library

### Navigation Bar
- Fixed/sticky top position with subtle shadow on scroll
- Logo left, nav items center, "Chat Now" CTA button right
- Height: h-20, semi-transparent backdrop blur on scroll
- Mobile: Hamburger menu, full-screen overlay

### Hero Section
- Height: min-h-[600px] md:min-h-[700px] - substantial but not forced 100vh
- Layout: 60/40 split (text left, visual right on desktop)
- Headline + subheadline + dual CTAs (primary + secondary outline)
- Background: Subtle gradient overlay or geometric pattern (very subtle)

### Service Cards (What We Do)
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Cards: Minimal border, hover lift effect (shadow-sm to shadow-lg)
- Icon + Title + Description + "Learn More" link
- Icons: Heroicons (outline style)

### Process Section (Our Process)
- Horizontal timeline or numbered step cards
- 4-5 steps displayed as connected journey
- Each step: Large number + title + description
- Visual connection line between steps

### Stats/Revenue Section
- Bold numbers with emerald accent color
- 3-4 key metrics in grid layout
- Format: Large number + label + brief context
- Background: Slight gray tint (0 0% 98%) for contrast

### Client Logos
- Grayscale logo grid, 6-8 logos
- 4-5 columns on desktop, 2-3 on mobile
- Logos in subtle containers with hover opacity change

### Testimonials (Reviews)
- 2-column cards on desktop
- Each card: Quote + Client name/title + Company + Avatar
- Clean card design with subtle shadow

### FAQ Section
- Accordion pattern with expand/collapse
- Questions as buttons, answers revealed below
- 6-8 common questions, single column max-w-3xl

### Footer
- 3-column layout: Company info, Quick links, Contact/Social
- Newsletter signup optional
- Copyright and legal links

## Images

**Hero Section:**
- Large feature image or illustration showing dashboard/analytics interface
- Placement: Right side of hero, 40% width on desktop
- Style: Clean mockup of marketing dashboard or abstract data visualization
- Format: Modern screenshot with slight 3D perspective tilt

**Process Section:**
- Small icon illustrations for each step (optional)
- Keep minimal, use icons from Heroicons primarily

**Client Logos:**
- Grayscale actual client logos (or placeholders if not available)

**Testimonial Avatars:**
- Professional headshots, circular cropping

## Interactions

**Minimal Animation Strategy:**
- Smooth scroll behavior for navigation
- Subtle hover states on cards (transform: translateY(-4px))
- CTA button scale on hover (scale: 1.02)
- FAQ accordion expand/collapse
- No distracting scroll animations or parallax

## Accessibility
- WCAG AA contrast ratios maintained
- Focus states clearly visible (ring-2 ring-indigo-500)
- Semantic HTML structure
- Keyboard navigation support

## Mobile Responsiveness
- All sections stack to single column on mobile
- Hero switches to text-over-image or stacked layout
- Navigation collapses to hamburger menu
- Touch-friendly button sizes (min-h-12)
- Reduced padding on mobile (py-12 vs py-24)

This design creates a professional, trust-building experience that positions Jupho as a credible, results-driven performance marketing partner while maintaining clean aesthetics and driving conversions.