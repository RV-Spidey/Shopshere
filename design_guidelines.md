# Online Shopping System - Design Guidelines

## Design Approach: Reference-Based E-commerce

**Primary References:** Shopify's clean conversion flow + Etsy's product focus + Amazon's functional efficiency

**Key Principle:** Create a trustworthy, visually appealing shopping experience that prioritizes product discovery and seamless checkout while maintaining robust admin functionality.

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary Brand: 220 70% 50% (Professional blue, trust-building)
- Primary Hover: 220 70% 45%
- Secondary: 280 60% 50% (Accent for CTAs)
- Success: 142 71% 45% (Order confirmation, stock status)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 220 20% 20%
- Text Secondary: 220 10% 50%
- Border: 220 15% 90%

**Dark Mode:**
- Primary Brand: 220 70% 55%
- Primary Hover: 220 70% 60%
- Secondary: 280 50% 60%
- Success: 142 60% 50%
- Background: 220 20% 8%
- Surface: 220 15% 12%
- Text Primary: 220 10% 95%
- Text Secondary: 220 10% 65%
- Border: 220 15% 20%

### B. Typography

**Font Families:**
- Primary: 'Inter' - All UI elements, body text
- Display: 'Plus Jakarta Sans' - Headers, hero titles, product names

**Hierarchy:**
- Hero Heading: 4xl-6xl, bold, tight leading
- Section Headings: 2xl-3xl, semibold
- Product Titles: lg-xl, medium
- Body Text: base, regular
- Captions/Meta: sm, regular
- Buttons/CTAs: base, medium, tracking-wide

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Micro spacing (component internals): 2, 4
- Standard spacing (cards, sections): 6, 8, 12
- Large spacing (section breaks): 16, 20

**Container Strategy:**
- Max-width: 7xl for main content
- Product grids: max-w-6xl
- Checkout flow: max-w-3xl (focused)
- Admin dashboard: full-width with constrained content areas

### D. Component Library

**Navigation:**
- Sticky header with search bar, category menu, cart icon, and account dropdown
- Mega-menu for product categories with visual previews
- Breadcrumb navigation on product/category pages
- Mobile: Slide-in drawer navigation with category accordion

**Product Components:**
- Product Grid: 4-column desktop, 2-column tablet, 1-column mobile with consistent card heights
- Product Card: Image (4:5 ratio), title, price, quick-add button, rating display
- Product Detail: Split layout - image gallery left (60%), details right (40%)
- Image Gallery: Main image with thumbnail strip, zoom on hover, lightbox on click

**Shopping Cart:**
- Slide-in cart drawer from right side
- Item cards with thumbnail, title, quantity adjuster, remove button
- Sticky footer with subtotal and checkout CTA
- Empty state with suggested products

**Forms & Inputs:**
- Consistent border-radius: rounded-lg for inputs, rounded-xl for cards
- Input states: default border-2, focus ring-4 with primary color
- Validation: Inline error messages in destructive red
- Checkout: Multi-step progress indicator, one section per step

**Admin Dashboard:**
- Sidebar navigation with collapsible sections
- Data tables with sorting, filtering, pagination
- Quick stats cards (4-column grid): Total Orders, Revenue, Products, Customers
- Action buttons: Primary (add/save), Secondary (edit), Destructive (delete)

**Data Display:**
- Order Cards: Timeline view with status badges
- Product Tables: Sortable columns, thumbnail previews, quick actions
- Status Badges: pill-shaped with semantic colors (processing/warning, shipped/blue, delivered/success)

**Overlays:**
- Modal: centered, max-w-2xl, backdrop blur
- Confirmation dialogs: compact, action-focused
- Toast notifications: bottom-right, auto-dismiss

### E. Visual Elements

**Images Strategy:**
- Hero Section: YES - Large hero image (70vh) showcasing featured products or seasonal collection
- Product Images: High-quality, consistent aspect ratio, white/neutral backgrounds
- Category Banners: Full-width images with overlay text
- Admin: Product thumbnails only

**Image Placement:**
- Homepage Hero: Full-width banner with CTA overlay (blurred button backgrounds)
- Featured Products: 3-column grid below hero with product images
- Category Pages: Header banner + product grid
- Product Detail: 2-3 large images in gallery format

**Buttons & CTAs:**
- Primary: Solid background, medium size, rounded-lg
- Secondary: Outline with subtle background on surfaces
- On images: Blurred background (backdrop-blur-sm), white text, no custom hover states
- Cart/Checkout: Large, prominent, fixed position on mobile

**Interactive States:**
- Hover: Subtle scale (1.02) for product cards, shadow increase
- Loading: Skeleton screens for product grids, spinner for actions
- Disabled: 50% opacity, cursor-not-allowed

---

## Page-Specific Guidelines

**Homepage:**
- Hero with featured collection image and seasonal CTA
- Category cards (4-column grid) with images
- Featured Products section
- Trust indicators (free shipping, returns, secure checkout)
- Newsletter signup with minimal form

**Product Listing:**
- Filter sidebar (collapsible on mobile)
- Sort dropdown (price, popularity, newest)
- Product grid with consistent spacing
- Pagination at bottom

**Product Detail:**
- Image gallery emphasis
- Clear pricing and stock status
- Size/variant selector (if applicable)
- Add to cart CTA (sticky on mobile)
- Product description tabs
- Related products carousel

**Checkout:**
- Progress steps (Cart → Shipping → Payment → Confirm)
- Order summary sidebar (sticky on desktop)
- Guest checkout option
- Payment method icons for trust

**Admin Dashboard:**
- Overview with KPI cards
- Recent orders list
- Low stock alerts
- Quick actions panel

---

## Accessibility & Polish

- Maintain WCAG AA contrast ratios in both modes
- Focus indicators visible on all interactive elements
- Touch targets minimum 44x44px on mobile
- Semantic HTML with proper ARIA labels
- Consistent dark mode across all inputs and forms
- Smooth transitions (150-200ms) for state changes only, no decorative animations