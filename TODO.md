# Portfolio Migration: Nuxt -> Next.js

## Background

This project is a rewrite of an existing portfolio website originally built with Nuxt 4 (Vue 3). The Nuxt version uses Nuxt UI for components and @nuxt/content for blog posts stored as Markdown/YML files. It features a personal portfolio for a UX/UI designer, including a landing page with hero, about, work experience, testimonials, blog preview, and FAQ sections, plus dedicated pages for projects, blog, speaking engagements, and an about page.

The goal is to migrate this portfolio to Next.js 16 (React 19) while adopting a different component and content ecosystem: **shadcn/ui** replaces Nuxt UI for the design system, and **fumadocs** replaces @nuxt/content for MDX-based blog content. An existing Next.js SaaS template project (`../soar-next`) serves as a reference for how these tools are configured together — its color theme, shadcn setup, fumadocs config, and globals.css can be reused directly.

This is not a 1:1 port — the Vue components and Nuxt-specific patterns (auto-imports, `useAsyncData`, `defineProps`, `.vue` SFCs) all need to be rethought as React components, server components, and Next.js App Router conventions.

## Source Reference

- **Nuxt portfolio**: `../nuxt-portfolio` (Vue 3 + Nuxt 4 + Nuxt UI + @nuxt/content)
- **Next.js template**: `../soar-next` (Next.js 16 + shadcn/ui + fumadocs + next-themes)
- **Target**: this project (`soar-portfolio`)

---

## Phase 1: Project Foundation & Tooling

### 1.1 Install core dependencies
- [x] Install shadcn/ui (`shadcn init`) — use `new-york` style, `neutral` base color, `lucide` icons (same as soar-next `components.json`)
- [x] Install `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui` for MDX blog content
- [x] Install `next-themes` for dark mode
- [x] Install `motion` (framer-motion successor) for animations
- [x] Install `lucide-react` for icons
- [x] Install `tw-animate-css`
- [x] Install `clsx`, `tailwind-merge`, `class-variance-authority` (shadcn utilities)

### 1.2 Configure fumadocs
- [x] Create `source.config.ts` — define blog collection with schema (title, description, date, author, tags, image, minRead)
- [x] Create `mdx-components.tsx` using fumadocs defaults (reference `../soar-next/mdx-components.tsx`)
- [x] Update `next.config.ts` to wrap with `createMDX` from `fumadocs-mdx/next`

### 1.3 Setup theme & globals.css
- [x] Copy color theme CSS variables from `../soar-next/src/app/globals.css` (shadcn neutral + oklch colors)
- [x] Add fumadocs CSS imports (`fumadocs-ui/css/neutral.css`, `fumadocs-ui/css/preset.css`)
- [x] Add shadcn CSS import (`shadcn/tailwind.css`)
- [x] Configure fonts — keep Geist (already in starter) or switch to match nuxt portfolio's Public Sans + Instrument Serif
- [x] Setup dark mode variant (`@custom-variant dark (&:is(.dark *))`)

### 1.4 Setup shadcn/ui base components
- [x] Add commonly needed components: `button`, `card`, `separator`, `accordion`, `tabs`, `avatar`, `badge`, `navigation-menu`, `carousel`
- [x] Create `src/lib/utils.ts` with `cn()` helper

---

## Phase 2: Layout & Navigation

### 2.1 Root layout (`src/app/layout.tsx`)
- [x] Wrap app with `ThemeProvider` from `next-themes`
- [x] Setup SEO metadata (title template: `%s - Portfolio`)
- [x] Configure viewport, favicon, lang attribute

### 2.2 Create header component
- [x] Build floating navigation bar (centered, rounded-full, backdrop-blur, shadow) matching nuxt's `AppHeader.vue`
- [x] Nav links: Home, Projects, Blog, Speaking, About
- [x] Include dark mode toggle button (using `next-themes`)
- [x] Responsive: show icons on mobile, labels on desktop

### 2.3 Create footer component
- [x] Credits text + social icon links (Discord, X/Twitter, GitHub)
- [x] Match layout from nuxt's `AppFooter.vue`

### 2.4 Create marketing layout
- [x] Container with side borders (`sm:border-x`) matching nuxt's `default.vue` layout
- [x] Include Header + Footer + children

---

## Phase 3: Home Page (Landing)

### 3.1 Hero section
- [x] Profile avatar with ring styling
- [x] Title: "Hey, I'm Emma Thompson UX/UI Designer"
- [x] Description text
- [x] CTA buttons: "Use this template" + availability status indicator (green dot with ping animation)
- [x] Social media icon links
- [x] Image marquee (horizontal auto-scroll of polaroid-style images with alternating rotation)
- [x] Blur-in entrance animations using `motion`

### 3.2 About section
- [x] Two-column grid layout (about text + work experience)
- [x] Left: "About Me" title + description paragraph
- [x] Right: Work experience timeline with company logos, dates, positions, colored company names

### 3.3 Blog preview section
- [x] "Latest Articles" title + description
- [x] Show latest 3 blog posts (horizontal card layout, naked variant)
- [x] "Read Article" link with arrow hover animation

### 3.4 Testimonials section
- [x] Carousel/slider with auto-play (4s delay)
- [x] Quote with decorative quotation marks
- [x] Author info (avatar, name, role)

### 3.5 FAQ section
- [x] Tabbed categories (Services & Process, Pricing & Timelines, About Me)
- [x] Accordion within each tab for Q&A items
- [x] Custom tab styling (rounded, muted background)

---

## Phase 4: Content & Data

### 4.1 Blog content (fumadocs MDX)
- [x] Create `content/blog/` directory
- [x] Migrate 4 blog posts from nuxt (`content/blog/*.md`)
- [x] Adapt frontmatter to match fumadocs schema: title, description, date, image, minRead, author (name + avatar)
- [x] Verify MDX rendering works with fumadocs

### 4.2 Static data files
- [x] Create data files or constants for:
  - Home page content (hero, about, experience, testimonials, FAQ) — from `content/index.yml`
  - Projects data — from `content/projects/*.yml` (4 projects: Bloom Finance, EcoTrack, Wavelength Music, Internal Developer Hub)
  - Speaking events — from `content/speaking.yml`
  - About page content — from `content/about.yml`
- [x] Decide format: TypeScript constants, JSON files, or fumadocs collections

### 4.3 Static assets
- [x] Copy hero images from `../nuxt-portfolio/public/hero/` (9 random-*.avif images)
- [x] Copy favicon

---

## Phase 5: Remaining Pages

### 5.1 Blog list page (`/blog`)
- [x] Page hero with title + description
- [x] Vertical list of blog posts with horizontal card layout
- [x] Each post: image (tilted, with shadow/border), title, description, date, author, "X min read" badge
- [x] Scroll-in animation (fade + translateY)

### 5.2 Blog detail page (`/blog/[slug]`)
- [x] Back link ("< Blog")
- [x] Date + min read header
- [x] Cover image (rounded, full-width)
- [x] Title (centered, large)
- [x] Description (centered, muted)
- [x] Author card (avatar + name, centered)
- [x] MDX body content (max-w-3xl, centered)
- [x] "Copy link" button
- [x] Previous/next post navigation (surround)

### 5.3 Projects page (`/projects`)
- [x] Page hero with title, description, CTA buttons ("Let's talk" + "Email me")
- [x] Project cards: horizontal layout, alternating image position (left/right)
- [x] Each card: year, title, description, image, "View Project" link with arrow animation
- [x] Scroll-in animation

### 5.4 Speaking page (`/speaking`)
- [x] Page hero with title, description, "Invite me to speak" button
- [x] Events grouped by category: Conferences, Live talks, Podcasts
- [x] Two-column layout: sticky category header + event list
- [x] Each event: location, date, title, Watch/Listen link with arrow animation
- [x] Left border accent on each event

### 5.5 About page (`/about`)
- [x] Page hero: horizontal layout with title, description, profile photo (slightly rotated with ring)
- [x] Rich text content section (markdown rendered)
- [x] Polaroid-style image gallery (overlapping, alternating rotation)

### 5.6 Error page
- [x] Custom 404/error page matching the portfolio's design

---

## Phase 6: Shared Components

- [x] `PolaroidItem` — image with tape effect, alternating rotation, hover animation
- [x] `ColorModeButton` — theme toggle (sun/moon icons) using `next-themes`
- [x] `CopyLinkButton` — copy current URL to clipboard with toast notification

---

## Phase 7: Polish & SEO

### 7.1 SEO
- [ ] Page-level meta tags (title, description, og:title, og:description)
- [ ] OG image generation or static OG images
- [ ] Structured data / JSON-LD if needed
- [ ] Sitemap generation

### 7.2 Animations
- [ ] Verify all `motion` animations work:
  - Hero blur-in entrance
  - Scroll-triggered fade-in (projects, blog posts, work experience)
  - Marquee auto-scroll
  - Carousel auto-play
  - Arrow hover transitions

### 7.3 Responsive design
- [ ] Test all pages on mobile, tablet, desktop
- [ ] Verify floating nav works on all breakpoints
- [ ] Ensure image sizing and layouts adapt properly

### 7.4 Dark mode
- [ ] Verify all components respect dark/light theme
- [ ] Theme-color meta tag updates on mode change
- [ ] Selection colors for both modes

---

## Tech Stack Summary

| Nuxt (source)           | Next.js (target)                    |
|-------------------------|-------------------------------------|
| Vue 3 + Nuxt 4          | React 19 + Next.js 16              |
| Nuxt UI                 | shadcn/ui (new-york)               |
| @nuxt/content           | fumadocs-mdx                       |
| motion-v                | motion (framer-motion)             |
| @nuxt/image             | next/image                         |
| Iconify (lucide/simple) | lucide-react                       |
| Tailwind CSS 4          | Tailwind CSS 4                     |
| @vueuse/nuxt            | React hooks                        |
| nuxt-og-image           | next/og or static OG images        |
| Nuxt color-mode         | next-themes                        |
| ESLint                  | Biome (from starter)               |

---

## Notes

- The soar-next template (`../soar-next`) provides reference implementations for: shadcn/ui setup, fumadocs blog collection, next-themes, globals.css color variables, motion animations, and mdx-components.tsx.
- Content in nuxt uses YML data files + Markdown. For Next.js, blog posts should use fumadocs MDX collections. Other data (projects, speaking, home page) can be simple TypeScript constants or JSON since they don't need rich text rendering.
- The nuxt portfolio uses Nuxt UI components (UPage, UPageHero, UButton, etc.) extensively. These need to be rebuilt using shadcn/ui primitives + custom Tailwind styling.
