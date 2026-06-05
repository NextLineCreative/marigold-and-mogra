# Marigold & Mogra

> _Weddings, tended like a garden._

A production-grade marketing site for a fictional, garden-rooted Indian wedding atelier based in Udaipur. The site is built as **one long, chaptered scroll-journey** — a storybook of a wedding coming to life, from the first mehndi to the last vidaai — with a small set of satellite pages hanging off it.

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict, `noUncheckedIndexedAccess`) |
| Styling | **Tailwind CSS v4** with a custom `@theme` — every colour, font, radius, shadow and easing curve is a token; no hard-coded hex in components |
| Animation | **Framer Motion** (`motion`) for scroll-linked draw, reveals and transitions |
| Smooth scroll | **Lenis** (`lenis/react`), synced to Motion's frameloop, disabled under reduced-motion |
| Primitives | **shadcn/ui** patterns (Radix Accordion / Label / Slot), fully restyled to the theme |
| Fonts | **next/font** self-hosting Cormorant, EB Garamond and Pinyon Script |
| Images | **next/image** with verified Unsplash sources + blur placeholders |

```bash
npm install
npm run dev      # http://localhost:3013
npm run build    # production build (static + SSG)
npm run lint
```

---

## Structural model — the journey is the spine

The home route (`/`) is **not** a landing page with sections; it's a single uninterrupted scroll that unfolds as six chapters, like a garden growing:

| # | Chapter | What it holds |
| --- | --- | --- |
| 01 | **The Seed** | Intro & philosophy — three guiding tenets |
| 02 | **Roots** | The founders' story (Meera & Aanya), portraits and studio stats |
| 03 | **Tending** | How we work, told as four growth stages (Sow · Root · Bud · Bloom) |
| 04 | **In Bloom** | The three packages, revealed as blossoming cards |
| 05 | **The Garden** | A dark, dramatic real-weddings carousel |
| 06 | **Forever** | Testimonials + the "join the garden" newsletter |

Each chapter is a full-height section with a **sticky chapter title** and **self-drawing botanical line-art**. The hero carries **drifting petals** (GPU-composited CSS, reduced-motion safe) over a soft watercolour wash.

A handful of **satellite pages** support the journey:

- `/packages` — the three tiers in full (**The Mogra / The Guldasta / The Bagh** — month-of, partial, full), a side-by-side comparison built for multi-day functions, and à-la-carte add-ons (mehndi, sangeet, haldi, décor), all priced in ₹.
- `/stories` — a masonry index of real weddings → `/stories/[slug]` soft story pages (6 written, statically generated): a Udaipur palace, an interfaith Delhi farmhouse, a Goa beach, a South-Indian wedding near Kochi, a big Punjabi wedding, and an intimate Himachal hill wedding.
- `/faq` — an accordion of 12 real Q&As across three categories.
- `/inquiry` — a multi-step "Tell us your love story" form with tender, encouraging UI.

---

## Navigation model

The navigation is **intentionally not a top nav bar.**

- **The growing vine (desktop).** A vertical vine is fixed to the left edge and **draws itself downward as you scroll** (a `motion.path` whose `pathLength` tracks scroll progress). Each chapter sits on the vine as a **flower bud** that **blooms** when its chapter is active (rAF scroll-spy), and clicking a bud scrolls (via Lenis) to that chapter. Hovering/focusing a bud reveals its chapter label.
- **The mobile stem.** Below `lg`, the vine becomes a slim, **bottom-anchored progress stem** with a bloom dot per chapter; the stem fills as you scroll, the current dot blooms, and tapping a dot jumps to that chapter.
- **The tiny menu (top-right).** A small "Explore" pill opens a panel linking the satellite pages only — keyboard-operable (Escape to close, click-outside to dismiss).
- **The brand mark (top-left).** A persistent monogram, always a link home.

Active-chapter tracking is an `rAF`-throttled scroll-spy (`hooks/use-active-chapter.ts`). Hash deep-links (e.g. `/#tending`, `/packages#the-bagh`) are routed through Lenis so they land correctly instead of being pulled back to the top.

---

## Palette

Cream + blush + sage + deep-green, with rose and gold accents — a deliberately soft, garden-elegant take on the Indian wedding palette rather than the loud one. Declared as tokens in `app/globals.css`:

| Token | Hex | Role |
| --- | --- | --- |
| `cream` / `shell` / `parchment` | `#fbf6ee` … | page & section canvases |
| `blush` / `blush-deep` / `rose` | `#ecc8c0` · `#d89c93` · `#be7468` | romance accents, script flourishes |
| `sage` / `sage-deep` | `#a6b59c` · `#7b8f6f` | botanicals, eyebrows, the vine |
| `fern` / `forest` / `forest-deep` | `#4e6b53` · `#2c3d31` · `#1e2a22` | body text, dark sections, footer |
| `gold` | `#bf9f63` | the bloomed flower's heart, gilt details |
| `ink` / `ink-soft` / `ink-faint` | warm near-blacks | running copy & muted text |

Large soft radii (`rounded-petal`, `rounded-bloom`, `rounded-pillow`), pill buttons, and soft layered shadows (`shadow-petal`, `shadow-bloom`) throughout. All contrast pairings target **WCAG AA**.

## Fonts

- **Cormorant** — display serif for headings & chapter titles.
- **Pinyon Script** — used sparingly for single-word flourishes (the `&`, "grown", "answered", "love story", "bloom").
- **EB Garamond** — warm, legible body serif.

## Voice

Warm, unhurried, quietly confident, with a horticultural metaphor running throughout (sow / root / bud / bloom; "tended, not staged"). The Indian context is carried in the words and rituals — mehndi, haldi, sangeet, baraat, pheras, vidaai; genda, mogra and gulab; the roka and the muhurat — rather than in loudness. The brand is two founders, **Meera & Aanya**, who deliberately stay small — twenty weddings a year, even the grand four-day ones. The inquiry copy insists there's "no such thing as too early, too small, or too undecided," and signs off with chai brewing.

---

## Accessibility & performance

- Semantic landmarks, a skip link, full keyboard operation, and visible focus rings.
- `prefers-reduced-motion` is honoured globally (CSS) and per-component (Motion's `useReducedMotion`): the vine renders fully drawn, petals settle, Lenis hands back to the native scroller, and transitions become instant.
- Per-page metadata + Open Graph, a `WeddingPlanner` JSON-LD block (Udaipur, India), `sitemap.xml`, `robots.txt`, and correct heading hierarchy.
- Lazy-loaded below-the-fold imagery via `next/image` with blur placeholders; no layout shift; the home journey stays GPU-composited.

## The reusable inquiry form

`components/forms/inquiry-form.tsx` is a four-step form with bloom-bud progress, per-step client-side validation, encouraging copy, and animated step transitions. With no backend, a completed inquiry is `console.log`-ged and the visitor receives a tender confirmation from Meera & Aanya. The newsletter signup behaves the same way.

---

## Project structure

```
app/
  layout.tsx              root layout · fonts · metadata · Lenis · nav · footer · JSON-LD
  page.tsx                the journey (hero + 6 chapters)
  packages/ stories/ faq/ inquiry/   satellite routes
  stories/[slug]/         SSG story pages
  sitemap.ts  robots.ts  not-found.tsx
components/
  navigation/             vine-nav · mobile-stem · satellite-menu · brand-mark · site-nav
  journey/                hero + one file per chapter + chapter-shell · reveal · story-carousel
  botanical/              draw-svg engine · art motifs · bloom-bud · petals
  forms/                  inquiry-form · newsletter-form
  ui/                     restyled shadcn primitives (button · input · select · label · accordion)
lib/
  content/                all invented copy (journey · packages · stories · testimonials · team · faq)
  fonts · images · site · chapters · utils
hooks/                    use-active-chapter · use-scroll-to
```

All imagery is placeholder (verified Unsplash sources); all brand content — **Marigold & Mogra**, its founders, packages, real weddings and reviews — is invented.
