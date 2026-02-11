# Fintech Landing — Enterprise Frontend Build

A production-grade marketing landing page for a fintech SaaS product, built as a technical demonstration of modern frontend engineering. Every decision — from the animation architecture to the component composition — is intentional.

## Stack

| Layer | Choice | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Static generation, file-based routing, React 19 support |
| **Styling** | Tailwind CSS v4 | Native CSS theme tokens, `@theme` inline config, zero runtime |
| **Components** | shadcn/ui + Magic UI | Accessible primitives (Radix) with animated overlays (BorderBeam, Particles, ShimmerButton) |
| **Animation** | Framer Motion (`motion/react`) + Motion Primitives | Orchestrated entrance sequences, scroll-triggered reveals, text effects |
| **Smooth Scroll** | Lenis | Native-feel inertia scrolling without breaking `position: sticky/fixed` |
| **Typography** | DM Sans (body) + Instrument Serif (display, locally hosted) | Distinctive pairing — geometric sans meets elegant serif |
| **Icons** | Lucide React | Tree-shakeable, consistent stroke weight |

## Architecture

```
src/
├── app/
│   ├── page.tsx              # Landing — section composition + scroll reveal layout
│   ├── early-access/page.tsx # Lead capture — form + portfolio reveal on submit
│   ├── layout.tsx            # Root layout — fonts, metadata, OG tags
│   └── globals.css           # Tailwind v4 theme config + brand tokens + noise overlay
├── components/
│   ├── sections/             # Page-level sections (Navbar, Hero, Features, CTA, etc.)
│   ├── ui/                   # Reusable primitives (shadcn/ui + Magic UI components)
│   ├── smooth-scroll.tsx     # Lenis provider with RAF loop
│   └── scroll-progress.tsx   # Top-of-page scroll indicator bar
├── context/
│   └── animation-gate.tsx    # Controls entrance animation replay across SPA navigations
├── fonts/                    # Locally hosted Instrument Serif (Regular + Italic)
└── lib/
    └── utils.ts              # cn() helper (clsx + tailwind-merge)
```

### Key Patterns

**Scroll Reveal Layout** — The landing page uses a fixed CTA/footer layer at `z-0` with the main content wrapper at `z-10` on a solid background with `rounded-b-[2.5rem]` and a box shadow. As the user scrolls past the content, a spacer element (`pointer-events-none`) allows the content to scroll away, revealing the dark CTA section underneath. This creates a "card lifting off" depth effect without any JavaScript scroll listeners.

**Animation Gate** — A module-level boolean flag (`hasPlayedOnce`) persists across SPA route changes but resets on hard refresh. The value is captured in a `useState` lazy initializer (pure read, Strict Mode safe) and flipped in `useEffect` (post-commit). This gives:
- Hard refresh → entrance animations play
- SPA back-navigation → content renders instantly, no replay

The flag is read via React Context (`useAnimationGate`) by any component that needs to conditionally gate its entrance animation.

**Animated Chat Demo** — The hero section features a multi-stage product demo that simulates a real conversation. Implemented as a state machine with 8 stages (`idle → typing → sent → thinking → response-text → response-data → response-meeting → complete`). Key details:
- Recursive `setTimeout` per keystroke with randomized 35–80ms delay for realistic typing
- Branded loading indicator (product logo + bouncing dots) during the "thinking" stage
- Progressive response reveal — text, then data bars with staggered fill animations, then metadata
- All side effects kept outside React state updaters to avoid Strict Mode double-invocation issues
- On SPA return, stage initializes to `complete` — all content renders immediately

**Component Composition** — Each section is a self-contained client component. The root `page.tsx` is a server component that composes them declaratively. Sections own their own scroll-triggered animations (`whileInView` + `viewport={{ once: true }}`), background layers, and layout.

**Brand Token System** — CSS custom properties defined in `:root` drive the entire color system: `--cream`, `--burnt`, `--ink`, with opacity variants via Tailwind's `/[opacity]` syntax. This extends shadcn's token system with domain-specific aliases.

## Design Decisions

- **Noise overlay** — A fractal noise texture via inline SVG (`feTurbulence`) at 2.5% opacity covers the viewport. Adds analog warmth without a network request.
- **Custom scrollbar** — Styled to brand color (`--burnt` thumb, `--cream` track) on WebKit browsers.
- **Selection color** — `::selection` uses `--burnt` on `--cream` for brand consistency even during text selection.
- **Font loading** — Instrument Serif is self-hosted (TTF) with `display: swap` for zero FOIT. DM Sans loads via `next/font/google` with automatic subsetting.
- **Background layering** — Hero uses multi-layer radial gradients + a CSS grid pattern masked with a radial gradient. CTA section composites a background image (`trees.png`) with a multi-stop gradient overlay for depth.
- **Responsive** — Mobile-first with breakpoints at `sm`, `md`, `lg`, `xl`. Navbar collapses to animated hamburger menu. Chat demo scales proportionally.

## Running Locally

```bash
npm install
npm run dev          # → http://localhost:3000
```

```bash
npm run build        # Static export — both / and /early-access are SSG'd
npm run start        # Serve production build
```

## Routes

| Path | Description |
|---|---|
| `/` | Marketing landing page with hero, features, comparison, integrations, security sections |
| `/early-access` | Lead capture form with animated portfolio reveal on submission |

## File Count

- **2** routes
- **8** page sections
- **12** UI primitives (shadcn/ui + Magic UI)
- **1** context provider
- **~36** source files total

## Dependencies

Zero unnecessary dependencies. The `package.json` has 12 production deps — no state management libraries, no CSS-in-JS runtime, no icon sprite sheets. Tailwind handles all styling at build time. Framer Motion is the single animation runtime.
