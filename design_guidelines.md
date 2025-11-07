# TavlidaSoft Design Guidelines

## Design Approach

**Reference-Based Approach** drawing inspiration from modern SaaS leaders:
- **Linear**: Clean typography, subtle animations, purposeful whitespace
- **Stripe**: Sophisticated restraint, gradient accents, professional polish
- **Vercel**: Bold typography hierarchy, confident use of space

**Core Principles**: Professional credibility with innovative edge, clarity over decoration, sophisticated simplicity

## Typography System

**Font Stack**: 
- Primary: Inter (via Google Fonts CDN)
- Headings: 600-700 weight
- Body: 400-500 weight

**Hierarchy**:
- Hero headline: text-5xl to text-7xl, font-semibold, tracking-tight
- Section headings: text-3xl to text-4xl, font-semibold
- Feature titles: text-xl to text-2xl, font-medium
- Body text: text-base to text-lg, leading-relaxed
- Captions/metadata: text-sm, font-medium

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8 to gap-12
- Content margins: mb-6, mb-8, mb-12

**Container Strategy**:
- Max-width: max-w-7xl for main sections
- Content areas: max-w-4xl for text-heavy sections
- Full-bleed sections for visual impact areas

**Grid Patterns**:
- Services: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Features: 2-column split layouts for text + visual pairings
- Testimonials/Stats: 3-4 column grid

## Component Library

**Navigation**:
- Sticky header with backdrop blur effect
- Logo left, menu items center/right, CTA button prominent
- Mobile: hamburger menu with slide-in panel
- Include: Home, Solutions, About, Contact

**Hero Section**:
- Large, impactful hero image (see Images section)
- Headline + supporting text + dual CTAs (primary + secondary)
- Height: 85vh with centered content
- Buttons on image with backdrop-blur-md backgrounds

**Services/Solutions Grid**:
- Cards with icons (Heroicons via CDN), titles, descriptions
- Subtle border, hover: slight elevation with shadow-lg transition
- Icon size: w-12 h-12, contained in rounded background shape

**Feature Sections**:
- Alternating left-right content/image layouts
- Compelling headline + paragraph + list of benefits/features
- Each feature gets dedicated section with breathing room

**About Section**:
- Company mission statement
- 2-column layout: story text + key metrics/achievements grid
- Stats displayed prominently (large numbers with labels)

**Contact Form**:
- 2-column layout: form left, contact info/office hours right
- Form fields: Name, Email, Company, Message (textarea)
- Include response time indicator ("We respond within 24 hours")

**Footer**:
- 4-column grid: Company info, Quick links, Solutions, Newsletter signup
- Social media icons (LinkedIn, Twitter, GitHub)
- Copyright and privacy/terms links

## Images

**Large Hero Image**: Yes - Technology/innovation theme
- Full-width background image showing modern workspace, abstract tech visualization, or team collaboration
- Overlay with subtle gradient for text readability
- Professional photography style (not stock-looking)

**Feature Section Images**:
- Dashboard screenshots showing software in action
- Abstract representations of business solutions (charts, analytics, workflow diagrams)
- Team collaboration moments (authentic, not overly staged)
- Placement: Alternating sides in feature sections

**About Section**:
- Team photo or office environment shot
- Authentic, professional but approachable

## Interaction Patterns

**Micro-interactions** (minimal, purposeful):
- Card hover: subtle lift (translate-y-1) + shadow
- Button hover: slight scale (scale-105)
- Image reveal: fade-in on scroll (intersection observer)

**NO complex animations** - keep interface snappy and professional

**Focus States**: Visible outline rings for accessibility on all interactive elements

## Page Structure

**Homepage Flow**:
1. Hero with compelling value proposition
2. Trusted by section (client logos if available, else skip)
3. Core solutions (3-card grid)
4. Feature deep-dives (3 alternating sections)
5. Social proof/testimonials
6. CTA section
7. Footer

**About Page**:
1. Company story hero
2. Mission/vision statement
3. Team/values section
4. Company metrics

**Responsive Behavior**:
- Mobile: Stack all multi-column layouts
- Tablet: 2-column maximum
- Desktop: Full grid layouts
- Images: Aspect ratio preserved, object-fit-cover

This design balances corporate professionalism with innovative, modern sensibilities - positioning TavlidaSoft as a credible yet forward-thinking software partner.