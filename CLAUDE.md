# CLAUDE.md - AI Assistant Guide for LK-cosmetics

## Project Overview

**LK-cosmetics** is a premium e-commerce landing page for an adaptive skincare system inspired by The Ordinary's minimalist aesthetic. The site features a luxury cosmetics product (Adaptive System) with a personalized skincare formula that customers can customize.

**Languages**: Multilingual support (English/French) with partial implementation
**Primary Language**: French (main content and documentation)
**Target Audience**: Premium skincare consumers

## Tech Stack

### Core Technologies
- **Next.js 14.2.5** - App Router (not Pages Router)
- **React 18.3.1** - UI framework
- **TypeScript 5.5.4** - Type-safe JavaScript
- **Tailwind CSS 3.4.7** - Utility-first CSS framework

### Development Tools
- **Playwright 1.57.0** - E2E testing
- **ESLint** - Code linting
- **PostCSS & Autoprefixer** - CSS processing

### Deployment
- **Netlify** - Primary hosting platform
- **@netlify/plugin-nextjs 5.15.3** - Netlify-Next.js integration
- **Node.js 20** - Runtime version

### Key Libraries
- React Context API - State management (Cart & Language)
- Next.js Image - Optimized image handling
- localStorage - Client-side persistence

## Project Structure

```
lk-cosmetics-/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles (Tailwind imports)
│   ├── checkout/                 # Checkout page
│   │   └── page.tsx
│   ├── thank-you/                # Post-purchase confirmation
│   │   └── page.tsx
│   ├── privacy/                  # Privacy policy page
│   │   └── page.tsx
│   └── terms/                    # Terms and conditions page
│       └── page.tsx
│
├── components/                   # React components (24 files)
│   ├── Header.tsx                # Navigation + cart + language selector
│   ├── Footer.tsx                # Site footer
│   ├── CartModal.tsx             # Shopping cart modal
│   ├── LuxuryHero.tsx            # Premium hero section
│   ├── Hero.tsx                  # Alternative hero
│   ├── VideoHero.tsx             # Video background hero
│   ├── ProductCard.tsx           # Main product card
│   ├── ProductDescription.tsx    # Product details
│   ├── ProductImage.tsx          # Product image component
│   ├── ProductShowcase.tsx       # Video/image showcase
│   ├── BoostersSection.tsx       # Booster products section
│   ├── CreamIngredients.tsx      # Ingredients breakdown
│   ├── Benefits.tsx              # Product benefits list
│   ├── UseDirections.tsx         # How to use instructions
│   ├── GuaranteeSection.tsx      # Money-back guarantee
│   ├── Testimonials.tsx          # Customer testimonials carousel
│   ├── FAQ.tsx                   # Frequently asked questions
│   ├── AboutBrand.tsx            # Brand story
│   ├── ImageGallery.tsx          # Interactive image gallery
│   ├── FullWidthImage.tsx        # Full-width hero images
│   ├── ShortVideo.tsx            # Short video component
│   ├── SkinAdvisor.tsx           # Skin type advisor
│   ├── TrustBadges.tsx           # Trust and security badges
│   └── WhatsInside.tsx           # Product composition
│
├── context/                      # React Context providers
│   ├── CartContext.tsx           # Shopping cart state (localStorage)
│   └── LanguageContext.tsx       # i18n state (localStorage + browser detection)
│
├── hooks/                        # Custom React hooks
│   └── useTranslation.ts         # Translation hook for i18n
│
├── lib/                          # Utility libraries
│   └── translations.ts           # EN/FR translations (67KB)
│
├── e2e/                          # Playwright E2E tests
│   ├── README.md                 # Testing documentation
│   ├── homepage.spec.ts          # Homepage tests
│   ├── cart.spec.ts              # Cart functionality tests
│   └── navigation.spec.ts        # Navigation and responsive tests
│
├── public/                       # Static assets
│   ├── images/                   # Product images
│   │   ├── boosters/             # Booster product images
│   │   ├── cream-base/           # Base cream images
│   │   └── steps/                # How-to step images
│   └── videos/                   # Video assets
│
├── scripts/                      # Build/utility scripts
│
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind customization
├── next.config.js                # Next.js configuration
├── playwright.config.ts          # Playwright test configuration
├── netlify.toml                  # Netlify deployment config
├── postcss.config.mjs            # PostCSS configuration
└── .gitignore                    # Git ignore rules
```

## Key Conventions

### Code Style

#### TypeScript Usage
- **Strict mode enabled**: All code must be type-safe
- **Interface definitions**: Use `interface` for object types
- **Type imports**: Use `import type` for type-only imports
- **No implicit any**: All variables must have explicit or inferred types

#### React Patterns
- **Client Components**: Components using hooks/state MUST have `'use client'` directive
- **Server Components**: Default in Next.js 14 App Router (no directive needed)
- **Functional Components**: Only functional components (no class components)
- **Arrow Functions**: Prefer arrow functions for component definitions
- **Props Typing**: Always define prop interfaces

Example:
```typescript
'use client'

import React from 'react'

interface MyComponentProps {
  title: string
  count?: number  // Optional prop
}

export default function MyComponent({ title, count = 0 }: MyComponentProps) {
  return <div>{title}: {count}</div>
}
```

#### File Naming
- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Utilities**: camelCase (e.g., `useTranslation.ts`)
- **Pages**: lowercase with hyphens for routes (e.g., `thank-you/page.tsx`)
- **Types**: PascalCase with `.ts` extension

#### Import Paths
- **Absolute imports**: Use `@/` prefix (configured in tsconfig.json)
  - `@/components/Header` instead of `../components/Header`
  - `@/context/CartContext` instead of `../../context/CartContext`

### Design System

#### Color Palette (Tailwind)
```typescript
colors: {
  'cream': '#FAF8F5',      // Main background
  'off-white': '#F5F3F0',  // Secondary background
  'beige': '#E8E4DD',      // Accent background
  'bronze': '#000000',     // Dark elements (actually black)
  'dark-gray': '#000000',  // Primary text
  'medium-gray': '#666666',// Secondary text
  'light-gray': '#E5E5E5', // Borders and dividers
}
```

#### Typography
- **Font**: Inter (Google Fonts)
- **Letter Spacing**: Wide tracking for premium feel
- **Hierarchy**: Clear size distinctions (text-sm to text-6xl)
- **Case**: UPPERCASE for labels and badges

#### Spacing
- **Sections**: `py-16 md:py-24` (vertical padding)
- **Containers**: `px-6 sm:px-8 lg:px-12` (horizontal padding)
- **Max Width**: `max-w-7xl mx-auto` (centered container)
- **Gaps**: `gap-16 lg:gap-24` (between elements)

#### Animations (Custom Tailwind)
```typescript
animations: {
  'fade-in': 'fadeIn 0.8s ease-in-out',
  'fade-in-up': 'fadeInUp 0.8s ease-out',
  'fade-in-down': 'fadeInDown 0.8s ease-out',
  'slide-in': 'slideIn 0.6s ease-out',
  'mix-particles': 'mixParticles 1.5s ease-in-out infinite',
}
```

### State Management

#### Cart Context (`CartContext.tsx`)
```typescript
// Usage in components
import { useCart } from '@/context/CartContext'

const { items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart()
```

**Features**:
- localStorage persistence
- Automatic quantity management
- Total calculations
- Cart item interface: `{ id, name, price, quantity }`

#### Language Context (`LanguageContext.tsx`)
```typescript
// Usage in components
import { useLanguage } from '@/context/LanguageContext'

const { language, setLanguage } = useLanguage()  // 'en' | 'fr'
```

**Features**:
- Browser language detection
- localStorage persistence
- Toggle between EN/FR

#### Translation Hook (`useTranslation.ts`)
```typescript
// Usage in components
'use client'
import { useTranslation } from '@/hooks/useTranslation'

const { t } = useTranslation()
return <h1>{t('hero.title')}</h1>
```

**Translation Keys**: Nested structure in `lib/translations.ts`
- `header.*` - Navigation
- `hero.*` - Hero sections
- `productCard.*` - Product details
- `common.*` - Shared text

### Image Handling

#### Next.js Image Component
```typescript
import Image from 'next/image'

<Image
  src="/images/product.jpg"
  alt="Descriptive alt text"
  width={800}
  height={600}
  priority={true}  // For above-fold images
  className="..."
/>
```

**Best Practices**:
- Always provide width/height or use `fill`
- Use `priority` for LCP images
- Optimize images before adding to `/public/images/`
- Prefer WebP format
- Use descriptive alt text

### Component Patterns

#### Server Component (Default)
```typescript
// No 'use client' directive
// Can fetch data directly
export default async function ServerComponent() {
  // Can use async/await directly
  return <div>Content</div>
}
```

#### Client Component (Interactive)
```typescript
'use client'

import { useState } from 'react'

export default function ClientComponent() {
  const [state, setState] = useState(false)
  return <button onClick={() => setState(!state)}>Toggle</button>
}
```

## Development Workflow

### Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Server runs on http://localhost:3004

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Development Server
- **Port**: 3004 (custom port, not default 3000)
- **Hot Reload**: Automatic on file changes
- **Fast Refresh**: Preserves component state

### Common Tasks

#### Adding a New Component

1. Create component file in `/components/`:
```typescript
'use client'  // Only if using hooks/interactivity

interface MyComponentProps {
  title: string
}

export default function MyComponent({ title }: MyComponentProps) {
  return <div>{title}</div>
}
```

2. Import in page or other component:
```typescript
import MyComponent from '@/components/MyComponent'
```

#### Adding a New Page

1. Create folder in `/app/`:
```bash
mkdir app/my-page
```

2. Create `page.tsx`:
```typescript
export default function MyPage() {
  return <div>My Page</div>
}
```

3. Accessible at `/my-page`

#### Adding Translations

1. Add to `lib/translations.ts`:
```typescript
export const translations = {
  en: {
    mySection: {
      title: 'My Title',
      description: 'Description'
    }
  },
  fr: {
    mySection: {
      title: 'Mon Titre',
      description: 'Description'
    }
  }
}
```

2. Use in component:
```typescript
'use client'
import { useTranslation } from '@/hooks/useTranslation'

const { t } = useTranslation()
<h1>{t('mySection.title')}</h1>
```

#### Modifying Cart Functionality

Cart logic is in `context/CartContext.tsx`. Available methods:
- `addToCart(item)` - Add item or increment quantity
- `removeFromCart(id)` - Remove item completely
- `updateQuantity(id, quantity)` - Update specific quantity
- `clearCart()` - Empty cart
- `totalItems` - Total number of items
- `totalPrice` - Total cart value

### Git Workflow

**Current Branch**: `claude/add-claude-documentation-T7rfB`

**Important**:
- Work on feature branches starting with `claude/`
- Branch names must end with matching session ID
- Push with: `git push -u origin <branch-name>`
- Create PRs to merge into main branch

### Code Quality

#### Before Committing
1. Run linter: `npm run lint`
2. Run tests: `npm run test:e2e`
3. Build locally: `npm run build`
4. Check TypeScript: Ensure no TS errors in IDE

#### Common Issues
- Missing `'use client'` directive when using hooks
- Import path issues (use `@/` prefix)
- TypeScript errors (strict mode)
- Image optimization warnings

## Testing

### E2E Tests (Playwright)

**Test Files**: Located in `/e2e/`
- `homepage.spec.ts` - Homepage functionality
- `cart.spec.ts` - Cart operations
- `navigation.spec.ts` - Navigation and responsive

**Commands**:
```bash
# Run all tests
npm run test:e2e

# Interactive UI mode
npm run test:e2e:ui

# Headed mode (visible browser)
npm run test:e2e:headed

# Debug mode
npm run test:e2e:debug

# View HTML report
npm run test:e2e:report
```

**Configuration**: `playwright.config.ts`
- Base URL: `http://localhost:3004`
- Browsers: Chromium, Firefox, WebKit
- Mobile: Pixel 5, iPhone 12
- Auto-start dev server before tests
- Screenshot on failure
- Trace on retry

**Writing Tests**:
```typescript
import { test, expect } from '@playwright/test'

test('should display product card', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Adaptive System')
})
```

## Deployment

### Netlify Configuration

**File**: `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
```

**Automatic Deployment**:
- Deploys on push to `main` branch
- Preview deployments for PRs
- Build command: `npm run build`
- Publish directory: `.next`

**Environment Variables**:
Set in Netlify dashboard under Site Settings > Environment Variables if needed.

### Build Process

1. Install dependencies: `npm install`
2. TypeScript compilation
3. Next.js build: Static generation + server components
4. Netlify plugin optimization
5. Deploy to CDN

## Internationalization (i18n)

### Current Status
**Implemented**: English (en) and French (fr)
**Coverage**: Partial - major components translated, some still have hardcoded text

### Fully Translated Components
- Header (navigation + language selector)
- LuxuryHero
- ProductDescription
- ShortVideo
- ProductCard

### Needs Translation (Hardcoded Text)
- BoostersSection
- CreamIngredients
- TrustBadges
- Benefits
- UseDirections
- GuaranteeSection
- Testimonials
- FAQ
- AboutBrand
- ImageGallery
- Footer

### Implementation Details
- **Storage**: `lib/translations.ts` (67KB file)
- **Context**: `LanguageContext.tsx` provides language state
- **Hook**: `useTranslation.ts` provides `t()` function
- **Detection**: Automatic browser language detection on first visit
- **Persistence**: Language choice saved in localStorage

## Important Files

### Configuration Files
- **tsconfig.json**: TypeScript configuration (strict mode, path aliases)
- **next.config.js**: Next.js config (currently minimal)
- **tailwind.config.ts**: Custom colors, animations, typography
- **playwright.config.ts**: E2E test configuration

### Documentation Files
- **README.md**: General project documentation (French)
- **MULTILINGUAL_SETUP.md**: i18n implementation guide
- **DESIGN_IMPROVEMENTS.md**: Design system documentation
- **FIXES_APPLIED.md**: Bug fixes and changes log
- **UX_IMPROVEMENTS.md**: UX enhancements documentation
- **README_MEDIA.md**: Media assets guide
- **e2e/README.md**: Testing guide

### Core Application Files
- **app/layout.tsx**: Root layout with providers (Cart + Language)
- **app/page.tsx**: Homepage composition
- **context/CartContext.tsx**: Shopping cart logic
- **lib/translations.ts**: All translations

## Things to Watch Out For

### Common Pitfalls

1. **Client vs Server Components**
   - Forgetting `'use client'` when using hooks/state
   - Trying to use `localStorage` in server components
   - Importing client components into server components breaks server-side features

2. **Import Paths**
   - Using relative imports (`../../`) instead of `@/` aliases
   - Incorrect casing in import paths (case-sensitive in production)

3. **TypeScript Strict Mode**
   - All types must be defined
   - No implicit `any`
   - Props must be typed

4. **Image Optimization**
   - Not providing width/height for images
   - Using `<img>` instead of Next.js `<Image>`
   - Not using `priority` for above-fold images

5. **Translations**
   - Some components still have hardcoded French/Russian text
   - Need to use `useTranslation()` hook consistently
   - Translation keys must exist in `lib/translations.ts`

6. **localStorage**
   - Only accessible in client components
   - Wrapped in `useEffect` to avoid hydration errors
   - Check for existence before accessing

7. **Git Branches**
   - Must use branches starting with `claude/`
   - Branch name must end with session ID
   - Push will fail (403) if branch naming is incorrect

### Performance Considerations

1. **Image Sizes**
   - Optimize images before adding to `/public/`
   - Use WebP format when possible
   - Keep file sizes reasonable

2. **Bundle Size**
   - Large translation file (67KB) - consider code splitting if adding more languages
   - Avoid importing entire libraries when only need specific functions

3. **Animations**
   - Use CSS animations (already in Tailwind config)
   - Avoid heavy JavaScript animations
   - Consider `prefers-reduced-motion` for accessibility

### Accessibility

1. **Alt Text**: All images must have descriptive alt text
2. **Semantic HTML**: Use proper heading hierarchy (h1, h2, h3)
3. **Keyboard Navigation**: Ensure interactive elements are keyboard accessible
4. **Color Contrast**: Maintain WCAG AA standards minimum

## AI Assistant Best Practices

### When Making Changes

1. **Read Before Editing**: Always read files before modifying
2. **Understand Context**: Check related components and dependencies
3. **Follow Patterns**: Match existing code style and patterns
4. **Test Changes**: Run `npm run build` and `npm run test:e2e`
5. **Update Docs**: Update relevant documentation if needed

### Component Development

1. **Use Existing Patterns**: Look at similar components first
2. **Type Everything**: Define all prop interfaces
3. **Client Directive**: Add `'use client'` only when necessary
4. **Translations**: Use translation hook for all text
5. **Responsive Design**: Test on mobile breakpoints (sm, md, lg)

### Code Organization

1. **One Component Per File**: Don't combine multiple components
2. **Logical Grouping**: Keep related code together
3. **Clear Naming**: Use descriptive, specific names
4. **Comments**: Add comments for complex logic only

### Git Commits

1. **Descriptive Messages**: Clear commit messages in French or English
2. **Logical Chunks**: Commit related changes together
3. **Test First**: Ensure tests pass before committing
4. **Branch Naming**: Follow `claude/<description>-<session-id>` pattern

## Quick Reference

### File Locations
- Components: `/components/*.tsx`
- Pages: `/app/*/page.tsx`
- Styles: `/app/globals.css` + Tailwind classes
- Images: `/public/images/`
- Videos: `/public/videos/`
- Tests: `/e2e/*.spec.ts`
- Translations: `/lib/translations.ts`
- Contexts: `/context/*.tsx`

### Key Commands
```bash
npm run dev          # Start dev server (port 3004)
npm run build        # Production build
npm run lint         # Lint code
npm run test:e2e     # Run E2E tests
npm run test:e2e:ui  # Interactive test mode
```

### Import Patterns
```typescript
// Next.js
import Image from 'next/image'
import Link from 'next/link'

// Components (use @/ alias)
import Header from '@/components/Header'

// Contexts
import { useCart } from '@/context/CartContext'
import { useLanguage } from '@/context/LanguageContext'

// Hooks
import { useTranslation } from '@/hooks/useTranslation'

// React
import { useState, useEffect } from 'react'
```

### TypeScript Patterns
```typescript
// Props interface
interface ComponentProps {
  title: string
  count?: number  // Optional
  onClick: () => void  // Function
  items: string[]  // Array
}

// Context type
interface ContextType {
  state: string
  setState: (value: string) => void
}

// State typing
const [value, setValue] = useState<string>('')
const [items, setItems] = useState<Item[]>([])
```

---

**Last Updated**: 2025-12-27
**Project Version**: 0.1.0
**Next.js Version**: 14.2.5
**Node Version**: 20
