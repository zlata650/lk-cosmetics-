# CLAUDE.md - AI Assistant Guide for LK-cosmetics

This document provides comprehensive guidance for AI assistants working on the LK-cosmetics e-commerce landing page. It covers architecture, conventions, patterns, and workflows essential for effective collaboration.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Technology Stack](#architecture--technology-stack)
3. [Directory Structure](#directory-structure)
4. [Core Concepts](#core-concepts)
5. [Development Workflows](#development-workflows)
6. [Code Conventions & Patterns](#code-conventions--patterns)
7. [Translation System](#translation-system)
8. [Testing Guidelines](#testing-guidelines)
9. [Deployment](#deployment)
10. [Common Tasks](#common-tasks)
11. [Important Files Reference](#important-files-reference)
12. [Troubleshooting](#troubleshooting)

---

## Project Overview

**LK-cosmetics Adaptive System** is a premium e-commerce landing page built with Next.js 14. It showcases a customizable skincare product with an interactive shopping experience.

### Key Features
- Single-product landing page with detailed product information
- Multilingual support (English, French, Russian)
- Interactive skin advisor/quiz
- Shopping cart with localStorage persistence
- Checkout flow (frontend only, no payment processing)
- Responsive design optimized for all devices
- Video-rich content with optimized playback
- E2E testing with Playwright

### Design Philosophy
- **Minimalist & Scientific**: Inspired by The Ordinary's design language
- **Premium Feel**: Subtle animations, refined typography, clean layouts
- **Content-Rich**: Detailed product information, ingredients, usage instructions
- **Conversion-Focused**: Multiple CTAs, trust badges, guarantees

---

## Architecture & Technology Stack

### Core Technologies
- **Next.js 14.2.5** (App Router)
- **React 18.3.1** (Client-side heavy)
- **TypeScript 5.5.4** (Strict mode enabled)
- **Tailwind CSS 3.4.7** (Custom design system)

### State Management
- **React Context API** (CartContext, LanguageContext)
- **localStorage** for persistence
- **No external state libraries** (Redux, Zustand, etc.)

### Testing & Build Tools
- **Playwright 1.57.0** for E2E testing
- **Netlify** for deployment with Next.js plugin
- **PostCSS** with Tailwind and Autoprefixer

### Important Architectural Decisions

#### 1. Client-Side Architecture
All components use `'use client'` directive. This is a **deliberate choice** for maximum interactivity:
```typescript
'use client'

export default function ComponentName() {
  // Component logic
}
```

#### 2. App Router (Not Pages Router)
Uses Next.js 14 App Router:
- Routes: `app/page.tsx`, `app/checkout/page.tsx`, etc.
- Layouts: `app/layout.tsx` wraps all pages
- No `pages/` directory

#### 3. No Backend/Database
- Cart data stored in **localStorage only**
- No API routes or server-side logic
- Ready for backend integration (checkout is simulated)

---

## Directory Structure

```
/home/user/lk-cosmetics-/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (providers, fonts, metadata)
│   ├── page.tsx                  # Homepage (landing page)
│   ├── globals.css               # Global Tailwind styles
│   ├── checkout/page.tsx         # Checkout page
│   ├── thank-you/page.tsx        # Order confirmation
│   ├── privacy/page.tsx          # Privacy policy
│   └── terms/page.tsx            # Terms of service
│
├── components/                   # React components (flat structure)
│   ├── Header.tsx                # Sticky header with nav + cart
│   ├── Footer.tsx                # Footer with links
│   ├── LuxuryHero.tsx            # Hero with video background
│   ├── ProductCard.tsx           # Main product card with CTA
│   ├── CartModal.tsx             # Shopping cart modal
│   ├── SkinAdvisor.tsx           # Interactive skin quiz
│   ├── CreamIngredients.tsx      # Ingredient breakdown
│   ├── ProductDescription.tsx    # Product details
│   ├── UseDirections.tsx         # Usage instructions
│   ├── Benefits.tsx              # Product benefits
│   ├── TrustBadges.tsx           # Trust indicators
│   ├── GuaranteeSection.tsx      # Quality guarantees
│   ├── Testimonials.tsx          # Customer reviews
│   ├── FAQ.tsx                   # FAQ accordion
│   ├── AboutBrand.tsx            # Brand story
│   └── [15+ other components]
│
├── context/                      # React Context providers
│   ├── CartContext.tsx           # Cart state + localStorage
│   └── LanguageContext.tsx       # Language selection + localStorage
│
├── hooks/                        # Custom React hooks
│   └── useTranslation.ts         # Translation hook (t function)
│
├── lib/                          # Utilities and data
│   └── translations.ts           # All translations (1300+ lines)
│
├── e2e/                          # Playwright E2E tests
│   ├── homepage.spec.ts          # Homepage tests
│   ├── cart.spec.ts              # Cart functionality tests
│   ├── navigation.spec.ts        # Navigation tests
│   └── README.md                 # Test documentation
│
├── public/                       # Static assets
│   ├── images/                   # Product images
│   │   ├── boosters/             # Booster variants
│   │   ├── cream-base/           # Cream base images
│   │   ├── steps/                # Usage steps
│   │   └── product.jpg           # Main product
│   └── videos/                   # Product videos (4 MP4s)
│
├── scripts/                      # Utility scripts
│   └── add-product-image.sh      # Image upload helper
│
├── package.json                  # Dependencies + scripts
├── next.config.js                # Next.js config (minimal)
├── tailwind.config.ts            # Tailwind custom config
├── tsconfig.json                 # TypeScript config
├── playwright.config.ts          # Playwright config
├── netlify.toml                  # Netlify deployment
└── .gitignore                    # Git ignored files
```

### Directory Conventions

1. **Flat Component Structure**: All components in `/components`, no subdirectories
2. **PascalCase Files**: Component files use PascalCase (e.g., `ProductCard.tsx`)
3. **Default Exports**: All components use default exports
4. **Colocation**: Related logic stays within components (no separate utils for component logic)

---

## Core Concepts

### 1. Cart Context (`context/CartContext.tsx`)

**Purpose**: Manage shopping cart state with localStorage persistence

**Interface**:
```typescript
interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalItems: number      // Computed: sum of quantities
  totalPrice: number      // Computed: sum of (price × quantity)
}
```

**Usage**:
```typescript
import { useCart } from '@/context/CartContext'

const { items, addToCart, totalPrice } = useCart()

addToCart({
  id: 'lk-adaptive-system',
  name: 'LK-cosmetics Adaptive System',
  price: 159
})
```

**Key Behaviors**:
- Adding existing item increments quantity (doesn't duplicate)
- Persists to `localStorage` on every change
- Loads from `localStorage` on mount
- Clears `localStorage` when cart is empty

### 2. Language Context (`context/LanguageContext.tsx`)

**Purpose**: Manage language selection with browser detection

**Interface**:
```typescript
type Language = 'en' | 'fr' | 'ru'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
}
```

**Usage**:
```typescript
import { useLanguage } from '@/context/LanguageContext'

const { language, setLanguage } = useLanguage()

setLanguage('fr') // Switches entire UI to French
```

**Initialization Logic**:
1. Check `localStorage` for saved language
2. If not found, detect from `navigator.language`
3. Fall back to `'ru'` if browser language not supported
4. Save selection to `localStorage`

### 3. Translation System

**Architecture**: Simple key-based lookup with nested objects

**Translation Hook** (`hooks/useTranslation.ts`):
```typescript
import { useTranslation } from '@/hooks/useTranslation'

const { t, language } = useTranslation()

// Simple translation
<h1>{t('hero.title')}</h1>

// With parameters
<p>{t('skinAdvisor.result.baseAmount', { amount: '2' })}</p>
// Uses {{amount}} placeholder in translations
```

**Translation File** (`lib/translations.ts`):
```typescript
export const translations = {
  en: {
    header: { product: 'Product', ... },
    hero: { title: 'Adaptive System', ... },
    // ... 20+ sections
  },
  fr: { /* same structure */ },
  ru: { /* same structure */ }
}
```

**Key Convention**: Use dot-notation organized by section:
- `header.product` → Header navigation
- `productCard.addToCart` → Product card button
- `checkout.firstName` → Checkout form field

---

## Development Workflows

### Starting Development

```bash
# Install dependencies
npm install

# Start dev server (runs on port 3004)
npm run dev

# Open http://localhost:3004
```

**Why port 3004?** Allows running multiple Next.js projects simultaneously. Matches Playwright test configuration.

### Building for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

**Build Output**: `.next/` directory (optimized, minified)

### Running Tests

```bash
# Run all E2E tests (headless)
npm run test:e2e

# Interactive UI mode (recommended for development)
npm run test:e2e:ui

# Headed mode (see browser)
npm run test:e2e:headed

# Debug mode (step through tests)
npm run test:e2e:debug

# View HTML report
npm run test:e2e:report
```

**Test Configuration**:
- Automatically starts dev server on port 3004
- Runs on 5 browsers: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari
- Screenshots on failure
- Traces on first retry

### Linting

```bash
npm run lint
```

Uses Next.js built-in ESLint configuration.

---

## Code Conventions & Patterns

### Component Structure Pattern

**Standard Component Template**:
```typescript
'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useCart } from '@/context/CartContext' // if needed

export default function ComponentName() {
  const { t } = useTranslation()
  const { addToCart } = useCart() // if needed

  return (
    <section
      id="section-id"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24"
    >
      <h2 className="text-3xl md:text-4xl font-light mb-6">
        {t('section.title')}
      </h2>
      {/* Content */}
    </section>
  )
}
```

**Key Elements**:
1. `'use client'` directive at top
2. Default export (not named)
3. `useTranslation()` for all text content
4. Section ID for hash navigation (e.g., `#section-id`)
5. Consistent max-width and padding

### Styling Patterns

#### 1. Section Layout
```tsx
className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24"
```
- Max width: 1280px (7xl)
- Responsive horizontal padding: 24px → 32px → 48px
- Vertical padding: 64px → 96px

#### 2. Typography Hierarchy
```tsx
// H1 (Hero titles)
className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight"

// H2 (Section titles)
className="text-3xl md:text-4xl font-light mb-6"

// H3 (Subsection titles)
className="text-xl md:text-2xl font-light mb-4"

// Body text
className="text-sm md:text-base text-medium-gray leading-relaxed"

// Small labels
className="text-[10px] tracking-[0.2em] uppercase text-medium-gray"
```

#### 3. Button Styles
```tsx
// Primary CTA
className="bg-dark-gray text-white px-10 py-3.5 text-xs font-light tracking-wider uppercase hover:opacity-80 transition-all duration-300"

// Secondary CTA
className="border border-dark-gray text-dark-gray px-10 py-3.5 text-xs font-light tracking-wider uppercase hover:bg-dark-gray hover:text-white transition-all duration-300"
```

#### 4. Grid Layouts
```tsx
// Two-column responsive grid
className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"

// Form grid
className="grid grid-cols-1 sm:grid-cols-2 gap-4"

// Three-column grid
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
```

#### 5. Hover Effects
```tsx
// Standard opacity hover
className="hover:opacity-70 transition-all duration-300"

// Underline on hover
<span className="relative group">
  {text}
  <span className="absolute bottom-0 left-0 w-0 h-px bg-dark-gray transition-all duration-300 group-hover:w-full" />
</span>

// Scale on hover
className="hover:scale-[1.02] transition-all duration-300"
```

### Video Handling Pattern

**Standard Video Component Pattern** (used in LuxuryHero, ProductCard):
```typescript
const videoRef = useRef<HTMLVideoElement>(null)
const sectionRef = useRef<HTMLElement>(null)

useEffect(() => {
  const section = sectionRef.current
  const video = videoRef.current
  if (!section || !video) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        const playVideo = async () => {
          try {
            video.currentTime = 0
          } catch {}

          const playPromise = video.play()
          if (playPromise && typeof playPromise.then === 'function') {
            playPromise.catch(() => {}) // Handle autoplay restrictions
          }
        }

        playVideo()

        video.addEventListener('ended', () => {
          video.pause()
          try {
            video.currentTime = 0
          } catch {}
        })
      }
    },
    { threshold: 0.4 } // Play when 40% visible
  )

  observer.observe(section)

  return () => {
    observer.disconnect()
  }
}, [])
```

**Why This Pattern?**
- Videos play automatically when scrolled into view
- Plays once, then pauses at start (doesn't loop)
- Gracefully handles browser autoplay restrictions
- Cleans up observers on unmount

### Form Handling Pattern

**Controlled Components with Unified Handler**:
```typescript
const [formData, setFormData] = useState({
  firstName: '',
  email: '',
  acceptTerms: false,
  // ... other fields
})

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const { name, value, type } = e.target
  if (type === 'checkbox') {
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({ ...prev, [name]: checked }))
  } else {
    setFormData(prev => ({ ...prev, [name]: value }))
  }
}

// Usage
<input
  type="text"
  name="firstName"
  value={formData.firstName}
  onChange={handleChange}
  required
/>
```

### TypeScript Conventions

1. **Strict Mode**: Always enabled (`strict: true`)
2. **Interface over Type**: Prefer `interface` for object shapes
3. **Const Assertions**: Use `as const` for constants
4. **Proper Typing**: Avoid `any`, use specific types

**Example**:
```typescript
// Product constant
const PRODUCT = {
  id: 'lk-adaptive-system',
  name: 'LK-cosmetics Adaptive System',
  price: 159,
} as const

// Props interface
interface ProductCardProps {
  showVideo?: boolean
  className?: string
}

// Event handlers
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault()
  // ...
}
```

### Navigation & Routing

**Hash Navigation** for same-page sections:
```tsx
// In Header
<a href="#product" className="...">
  {t('header.product')}
</a>

// In Component
<section id="product" className="...">
  {/* Content */}
</section>
```

**Route Navigation** for different pages:
```tsx
import Link from 'next/link'

<Link href="/checkout" className="...">
  {t('cart.proceedToCheckout')}
</Link>
```

---

## Translation System

### Adding New Translations

**1. Add to `lib/translations.ts`**:
```typescript
export const translations = {
  en: {
    // ... existing translations
    newSection: {
      title: 'New Section Title',
      description: 'Description text',
      cta: 'Call to Action'
    }
  },
  fr: {
    // ... existing translations
    newSection: {
      title: 'Nouveau Titre de Section',
      description: 'Texte de description',
      cta: 'Appel à l\'action'
    }
  },
  ru: {
    // ... existing translations
    newSection: {
      title: 'Заголовок новой секции',
      description: 'Текст описания',
      cta: 'Призыв к действию'
    }
  }
}
```

**2. Use in Component**:
```typescript
const { t } = useTranslation()

<h2>{t('newSection.title')}</h2>
<p>{t('newSection.description')}</p>
<button>{t('newSection.cta')}</button>
```

### Translation with Parameters

**In `translations.ts`**:
```typescript
result: {
  message: 'We recommend {{amount}} drops for your skin type'
}
```

**In Component**:
```typescript
t('result.message', { amount: '3-4' })
// Output: "We recommend 3-4 drops for your skin type"
```

### Translation Organization

**Section-Based Structure**:
- `header.*` - Header navigation
- `hero.*` - Hero section
- `productCard.*` - Product card
- `productDescription.*` - Product details
- `skinAdvisor.*` - Skin quiz
- `checkout.*` - Checkout form
- `cart.*` - Cart modal
- `common.*` - Shared elements (buttons, etc.)
- `footer.*` - Footer links

**Naming Conventions**:
- Use camelCase for keys: `addToCart`, not `add_to_cart`
- Be descriptive: `proceedToCheckout` not `button1`
- Group related translations: `result.title`, `result.description`

---

## Testing Guidelines

### Test Structure

Tests live in `/e2e/` and use Playwright.

**Example Test**:
```typescript
import { test, expect } from '@playwright/test'

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should do something', async ({ page }) => {
    // Arrange
    const button = page.getByRole('button', { name: /add to cart/i })

    // Act
    await button.click()

    // Assert
    await expect(page.getByText(/item added/i)).toBeVisible()
  })
})
```

### Multilingual Test Selectors

**Pattern for Language-Agnostic Selectors**:
```typescript
// Match text in any language
const cartButton = page.getByRole('button', {
  name: /корзина|panier|cart/i
})

// Use data attributes (preferred for tests)
<button data-testid="cart-button">{t('cart.title')}</button>

const cartButton = page.getByTestId('cart-button')
```

### Testing Best Practices

1. **Use Semantic Selectors**: Prefer `getByRole`, `getByLabel` over CSS selectors
2. **Multilingual Support**: Always account for all 3 languages
3. **Wait for State**: Use `waitForSelector` or `waitForTimeout` for async updates
4. **Test User Flows**: Test complete workflows, not just individual actions
5. **Mobile + Desktop**: Tests run on both automatically

---

## Deployment

### Netlify Deployment

**Configuration**: See `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
```

**Deployment Trigger**: Automatic on push to `main` branch

**Manual Deploy**:
1. Push to GitHub: `git push origin main`
2. Netlify detects push and builds automatically
3. Deploy completes in ~2-3 minutes

### Environment Variables

Currently **no environment variables** required. If adding (e.g., payment API keys):

1. Add to Netlify dashboard: Site settings → Environment variables
2. Access in code: `process.env.NEXT_PUBLIC_API_KEY`
3. Prefix public vars with `NEXT_PUBLIC_`

### Build Optimization

**Automatic Optimizations**:
- Code splitting per route
- Image optimization (Next.js Image)
- CSS purging (Tailwind removes unused styles)
- Minification (JS, CSS, HTML)
- Static asset caching

**Build Time**: ~1-2 minutes on Netlify

---

## Common Tasks

### Task 1: Add New Component to Homepage

**Steps**:

1. **Create Component**:
```typescript
// components/NewSection.tsx
'use client'

import { useTranslation } from '@/hooks/useTranslation'

export default function NewSection() {
  const { t } = useTranslation()

  return (
    <section
      id="new-section"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24"
    >
      <h2 className="text-3xl md:text-4xl font-light mb-6">
        {t('newSection.title')}
      </h2>
      <p className="text-sm md:text-base text-medium-gray">
        {t('newSection.description')}
      </p>
    </section>
  )
}
```

2. **Add Translations** (`lib/translations.ts`):
```typescript
// Add to all 3 languages
newSection: {
  title: 'New Section Title',
  description: 'Description text'
}
```

3. **Add to Homepage** (`app/page.tsx`):
```typescript
import NewSection from '@/components/NewSection'

export default function Home() {
  return (
    <>
      {/* ... existing components */}
      <NewSection />
      {/* ... more components */}
    </>
  )
}
```

### Task 2: Update Product Price

**File**: Look for `PRODUCT` constant in components (usually `ProductCard.tsx`)

```typescript
const PRODUCT = {
  id: 'lk-adaptive-system',
  name: 'LK-cosmetics Adaptive System',
  price: 159, // Change this value
} as const
```

**Note**: Price is hardcoded. Update in all components that define it.

### Task 3: Add New Language

**Steps**:

1. **Update Language Type** (`context/LanguageContext.tsx`):
```typescript
type Language = 'en' | 'fr' | 'ru' | 'es' // Add 'es'
```

2. **Add Translations** (`lib/translations.ts`):
```typescript
export const translations = {
  en: { /* ... */ },
  fr: { /* ... */ },
  ru: { /* ... */ },
  es: { // Add complete Spanish translations
    header: { product: 'Producto', ... },
    // ... all sections
  }
}
```

3. **Update Language Selector** (`components/Header.tsx`):
```tsx
<button onClick={() => setLanguage('es')}>ES</button>
```

### Task 4: Modify Tailwind Colors

**File**: `tailwind.config.ts`

```typescript
extend: {
  colors: {
    'cream': '#FAF8F5',
    'new-color': '#FF6B6B', // Add new color
  }
}
```

**Usage**:
```tsx
className="bg-new-color text-white"
```

### Task 5: Add New Page

**Steps**:

1. **Create Page File**:
```typescript
// app/new-page/page.tsx
'use client'

import { useTranslation } from '@/hooks/useTranslation'

export default function NewPage() {
  const { t } = useTranslation()

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1>{t('newPage.title')}</h1>
    </div>
  )
}
```

2. **Add Translations**:
```typescript
newPage: {
  title: 'New Page Title'
}
```

3. **Add Navigation** (if needed):
```tsx
<Link href="/new-page">{t('newPage.title')}</Link>
```

**Route**: Automatically available at `/new-page`

---

## Important Files Reference

### Must-Read Files for AI Assistants

| File | Purpose | When to Modify |
|------|---------|----------------|
| `lib/translations.ts` | All text content | Adding/changing any text |
| `context/CartContext.tsx` | Cart logic | Changing cart behavior |
| `context/LanguageContext.tsx` | Language switching | Adding languages |
| `app/page.tsx` | Homepage structure | Adding/removing sections |
| `app/layout.tsx` | Global layout | Changing fonts, providers |
| `tailwind.config.ts` | Design system | Changing colors, spacing |
| `components/Header.tsx` | Navigation | Changing header |
| `components/ProductCard.tsx` | Main product | Changing product details |
| `package.json` | Dependencies | Adding packages |

### Configuration Files

| File | Purpose |
|------|---------|
| `next.config.js` | Next.js settings |
| `tsconfig.json` | TypeScript compiler |
| `playwright.config.ts` | Test configuration |
| `postcss.config.mjs` | CSS processing |
| `netlify.toml` | Deployment settings |

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview |
| `MULTILINGUAL_SETUP.md` | Translation guide |
| `e2e/README.md` | Testing guide |
| `public/IMAGES_GUIDE.md` | Image assets |
| `public/MEDIA_GUIDE.md` | Video assets |

---

## Troubleshooting

### Common Issues

#### Issue: Translation Not Showing

**Symptoms**: Seeing translation key instead of text (e.g., "header.product")

**Causes**:
1. Translation key doesn't exist in `lib/translations.ts`
2. Typo in translation key
3. Missing language in translations object

**Solutions**:
1. Add translation to all 3 languages
2. Check key spelling: `t('header.product')` matches `translations.en.header.product`
3. Ensure language exists in `translations` object

#### Issue: Cart Not Persisting

**Symptoms**: Cart empties on page reload

**Causes**:
1. localStorage disabled in browser
2. Incognito/private mode
3. Browser security settings

**Solutions**:
1. Test in normal browser mode
2. Check browser console for localStorage errors
3. Verify CartContext is wrapping app in `layout.tsx`

#### Issue: Video Not Playing

**Symptoms**: Video doesn't autoplay or shows controls

**Causes**:
1. Browser autoplay restrictions
2. Video file not found
3. IntersectionObserver not supported (old browsers)

**Solutions**:
1. Check video path in `public/videos/`
2. Verify IntersectionObserver polyfill if supporting old browsers
3. Add user interaction before playing (browsers block autoplay without interaction)

#### Issue: Tests Failing

**Symptoms**: Playwright tests timeout or fail assertions

**Causes**:
1. Dev server not running
2. Port 3004 already in use
3. Text changed but test selector not updated
4. Language mismatch in test

**Solutions**:
```bash
# Kill process on port 3004
lsof -ti:3004 | xargs kill -9

# Run tests with headed mode to debug
npm run test:e2e:headed

# Use multilingual selectors
page.getByRole('button', { name: /корзина|panier|cart/i })
```

#### Issue: Build Failing

**Symptoms**: `npm run build` errors

**Common Errors**:
1. **TypeScript errors**: Fix type issues, run `npm run lint`
2. **Missing dependencies**: Run `npm install`
3. **Out of memory**: Increase Node memory: `NODE_OPTIONS=--max-old-space-size=4096 npm run build`

#### Issue: Styles Not Applying

**Symptoms**: Tailwind classes not working

**Causes**:
1. Typo in class name
2. Custom class not in config
3. Purging issue

**Solutions**:
1. Check class name spelling
2. Add custom classes to `tailwind.config.ts`
3. Restart dev server: `npm run dev`

---

## Best Practices for AI Assistants

### When Making Changes

1. **Read Before Modifying**: Always read files before editing
2. **Maintain Consistency**: Match existing patterns and conventions
3. **Update All Languages**: When adding translations, add to en, fr, AND ru
4. **Test Locally**: Run `npm run dev` to verify changes work
5. **Run Tests**: Execute `npm run test:e2e` before committing
6. **Check Responsiveness**: Test on mobile breakpoints
7. **Preserve Accessibility**: Maintain semantic HTML and ARIA attributes

### Code Quality Checklist

- [ ] All text uses `t()` function (no hardcoded strings)
- [ ] TypeScript strict mode passes (no `any` types)
- [ ] Responsive classes included (sm:, md:, lg:)
- [ ] Hover states defined for interactive elements
- [ ] Event handlers have proper types
- [ ] Components use default exports
- [ ] Section IDs match navigation hrefs
- [ ] Cleanup functions in useEffect where needed

### Documentation Standards

When adding features:
1. Update this CLAUDE.md if architectural changes
2. Add JSDoc comments for complex logic
3. Update README.md if user-facing changes
4. Add tests to `/e2e/` for new functionality

### Performance Considerations

1. **Images**: Use Next.js `<Image>` component when possible
2. **Videos**: Keep videos under 5MB, use MP4 format
3. **Lazy Loading**: Heavy components should load on interaction
4. **Bundle Size**: Check imports, avoid large libraries
5. **Tailwind Purging**: Let Tailwind remove unused CSS automatically

---

## Quick Reference

### Useful Commands

```bash
# Development
npm run dev              # Start dev server (port 3004)
npm run build            # Production build
npm run start            # Run production server

# Testing
npm run test:e2e         # Run E2E tests
npm run test:e2e:ui      # Interactive test UI
npm run lint             # Run linter

# Utilities
npm install <package>    # Add dependency
npx next info            # Show Next.js config
```

### Key Imports

```typescript
// Translation
import { useTranslation } from '@/hooks/useTranslation'
const { t, language } = useTranslation()

// Cart
import { useCart } from '@/context/CartContext'
const { items, addToCart, totalPrice } = useCart()

// Language
import { useLanguage } from '@/context/LanguageContext'
const { language, setLanguage } = useLanguage()

// Next.js
import Link from 'next/link'
import Image from 'next/image'
```

### Color Palette

```typescript
'cream':       '#FAF8F5'  // Primary background
'off-white':   '#F5F3F0'  // Secondary background
'beige':       '#E8E4DD'  // Tertiary background
'bronze':      '#000000'  // Accent (black)
'dark-gray':   '#000000'  // Text primary
'medium-gray': '#666666'  // Text secondary
'light-gray':  '#E5E5E5'  // Borders
```

### Responsive Breakpoints

```typescript
sm:  640px   // Small devices
md:  768px   // Medium devices
lg:  1024px  // Large devices
xl:  1280px  // Extra large
2xl: 1536px  // 2x extra large
```

---

## Conclusion

This guide covers the essential knowledge for working effectively on the LK-cosmetics codebase. Key takeaways:

1. **Client-side architecture** with React Context for state
2. **Multilingual support** via translation system (always update all 3 languages)
3. **Tailwind-based design system** with consistent patterns
4. **localStorage persistence** for cart and language
5. **Playwright testing** with multilingual considerations
6. **Netlify deployment** with automatic builds

For questions or clarifications, refer to:
- Main README: Project setup and deployment
- Code files: Inline comments and patterns
- Test files: Expected behavior examples
- This document: Architecture and conventions

Happy coding! 🚀
