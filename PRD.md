# Curiosity — Product Requirements Document (PRD)

## 1. Overview

**Product Name:** Curiosity
**Tagline:** Learn anything in 30 seconds
**Version:** 1.0 (MVP)
**Author:** Solo Developer
**Date:** March 2026

### 1.1 Problem Statement

Traditional encyclopedias (like Wikipedia) are text-heavy, visually dull, and designed for deep reading — not quick learning. Gen Z and younger audiences consume information in short, visual, interactive formats. There's no free, modern encyclopedia that delivers knowledge the way this generation actually absorbs it.

### 1.2 Solution

Curiosity is a free, visual encyclopedia web app that presents knowledge as bite-sized, beautifully designed topic cards. Every topic is a 30-second learning experience — stunning hero image, concise summary, fun facts, interactive quiz, and a video — no walls of text.

### 1.3 Target Audience

| Segment | Age | Behavior |
|---------|-----|----------|
| Gen Z students | 13–25 | Short attention span, visual learners, mobile-first |
| Kids (with parents) | 8–12 | Curious, need simple language, love visuals & quizzes |
| Casual learners | 25–40 | Want quick knowledge bites during commute/break |
| Educators | Any | Looking for free, visual teaching aids |

### 1.4 Success Metrics (Post-Launch)

- **Monthly Active Users (MAU):** 1,000+ within 3 months
- **Average Session Duration:** 3+ minutes
- **Pages Per Session:** 4+ topics viewed
- **Bounce Rate:** < 50%
- **Lighthouse Score:** 90+ (Performance, Accessibility, SEO)

---

## 2. Product Vision

### 2.1 Core Principles

1. **30-Second Rule** — Every topic can be understood in 30 seconds or less
2. **Visual First** — Images and design before text
3. **Zero Friction** — No signup, no ads, no popups, no paywall
4. **Child-Safe** — Simple language, no inappropriate content
5. **Premium Feel** — Looks like a $20/month app, costs $0

### 2.2 What Curiosity is NOT

- Not a Wikipedia replacement (no 10,000-word articles)
- Not a social platform (no comments, no user accounts in v1)
- Not AI-generated content (curated, reviewed, quality-first)
- Not a news app (timeless knowledge, not current events)

---

## 3. Features & Requirements

### 3.1 Core Features (MVP — v1.0)

#### F1: Home Page
| Requirement | Priority | Details |
|------------|----------|---------|
| Hero section with search | P0 | Animated gradient, tagline, search bar |
| Category grid | P0 | 7 categories with icons, links to category pages |
| Featured topics | P0 | 8 hand-picked topic cards in a grid |
| "Did You Know?" fact | P1 | Random fact from any topic, rotates on refresh |
| Popular search terms | P2 | Clickable chips below search bar |

#### F2: Topic Page (Core Experience)
| Requirement | Priority | Details |
|------------|----------|---------|
| Hero image (full-width) | P0 | Unsplash/Wikimedia image with gradient overlay |
| Title + category badge | P0 | Category color-coded badge |
| Summary (50–80 words) | P0 | The "TL;DR" — main content |
| Key Facts (3–5) | P0 | Visual fact cards with lightbulb icon |
| Dive Deeper section | P1 | Expandable MDX content (2–3 paragraphs) |
| YouTube video embed | P1 | Lazy-loaded, shows thumbnail first |
| Interactive quiz | P1 | 2–3 multiple choice questions with instant feedback |
| Related topics | P1 | 3 related topic cards at bottom |
| Tags | P2 | Clickable tags linking to search |
| Difficulty badge | P2 | Beginner / Intermediate label |

#### F3: Explore Page
| Requirement | Priority | Details |
|------------|----------|---------|
| Topic grid | P0 | All topics in a responsive card grid |
| Category filters | P0 | Chip-style filter buttons |
| Search bar | P1 | Filter/search within explore |
| Topic count | P2 | Shows total number of topics |

#### F4: Category Page
| Requirement | Priority | Details |
|------------|----------|---------|
| Category header | P0 | Icon, name, description |
| Filtered topic grid | P0 | Only topics in this category |
| Back navigation | P1 | Link back to explore |

#### F5: Search
| Requirement | Priority | Details |
|------------|----------|---------|
| Fuzzy search | P0 | Searches across title, summary, tags, facts |
| Real-time results | P0 | Results update as you type (client-side) |
| No results state | P1 | Helpful message with link to explore |

#### F6: Navigation & Theme
| Requirement | Priority | Details |
|------------|----------|---------|
| Top navbar | P0 | Logo, nav links, search icon, theme toggle |
| Mobile hamburger menu | P0 | Animated slide-down on mobile |
| Dark/Light mode | P0 | Dark default, toggle in navbar |
| Footer | P2 | Category links, credits, "Made with curiosity" |

### 3.2 Future Features (v2.0+)

| Feature | Description | Priority |
|---------|-------------|----------|
| Wikipedia API integration | Auto-generate topic cards from Wikipedia summaries | P1 |
| NASA APOD | Astronomy Picture of the Day on home page | P1 |
| Bookmarks | Save favorite topics (localStorage) | P2 |
| Reading progress | Track which topics you've read | P2 |
| Topic suggestions | "Suggest a topic" form | P2 |
| Shareable cards | Generate OG image cards for social sharing | P2 |
| PWA support | Install as mobile app | P2 |
| Accessibility audit | Full WCAG 2.1 AA compliance | P1 |
| Multilingual support | Hindi, Spanish translations | P3 |
| User accounts | Optional signup for bookmarks & progress sync | P3 |

---

## 4. Content Strategy

### 4.1 Content Types

| Type | Source | Quality | Volume |
|------|--------|---------|--------|
| Featured (MDX) | Hand-crafted | High — reviewed, polished | 30 topics at launch |
| API-powered | Wikipedia/NASA APIs | Medium — auto-generated | Unlimited (v2) |

### 4.2 Content Guidelines

- **Summary:** 50–80 words. No jargon. Write like you're explaining to a smart 12-year-old.
- **Facts:** 3–5 per topic. Start with a number or surprising statement. Keep under 20 words each.
- **Quiz:** 2–3 questions. Multiple choice (3 options). One clearly correct answer.
- **Dive Deeper:** 2–3 short paragraphs. Optional. For users who want more detail.
- **Images:** High-quality, relevant. Prefer landscape (16:10). Source from Unsplash or Wikimedia Commons.
- **Videos:** Educational YouTube videos. Under 10 minutes preferred. From trusted channels (Kurzgesagt, NASA, National Geographic, etc.)

### 4.3 Categories (v1)

| Category | Target Topics (v1) | Subcategories |
|----------|-------------------|---------------|
| Space | 5 | Planets, Stars, Missions, Phenomena |
| Human Body | 3 | Brain, Genetics, Systems |
| Nature | 3 | Geology, Climate, Ecosystems |
| Animals | 2 | Marine, Wildlife |
| Ocean | 2 | Deep Sea, Marine Life |
| Technology | 2 | AI, Computing |
| History | 2 | Space History, Ancient |

### 4.4 Content at Launch (10 Topics)

1. Black Holes (Space)
2. Mars (Space)
3. Human Brain (Human Body)
4. DNA (Human Body)
5. Volcanoes (Nature)
6. Rainforests (Nature)
7. Octopuses (Animals)
8. Mariana Trench (Ocean)
9. Artificial Intelligence (Technology)
10. Moon Landing (History)

---

## 5. Technical Architecture

### 5.1 Tech Stack

| Layer | Technology | Justification |
|-------|-----------|---------------|
| Framework | Next.js 16 (App Router) | SSR/SSG, great DX, free on Vercel |
| Language | TypeScript | Type safety, better DX |
| Styling | Tailwind CSS v4 | Utility-first, rapid development |
| Animations | Framer Motion | Smooth, declarative animations |
| Content | MDX + gray-matter | Rich markdown with React components |
| Search | Fuse.js | Client-side fuzzy search, no backend |
| Theme | next-themes | Dark/light mode with system detection |
| Icons | Lucide React | Consistent, tree-shakeable icon set |
| Hosting | Vercel | Free tier, optimized for Next.js |

### 5.2 Project Structure

```
curiosity/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout (fonts, theme, nav, footer)
│   │   ├── page.tsx            # Home page
│   │   ├── explore/            # Browse all topics
│   │   ├── topic/[slug]/       # Individual topic view
│   │   ├── category/[slug]/    # Category filtered view
│   │   └── search/             # Search results
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   └── ui/                 # TopicCard, Badge, SearchBar, etc.
│   ├── content/topics/         # MDX topic files
│   └── lib/                    # Helpers (topics, categories, search)
├── public/images/              # Static assets
├── next.config.ts
├── package.json
└── PRD.md                      # This document
```

### 5.3 Data Flow

```
MDX Files (src/content/topics/*.mdx)
  ↓ gray-matter (parse frontmatter + content)
  ↓ lib/topics.ts (getAllTopics, getBySlug, getByCategory)
  ↓ Server Components (pre-rendered at build time)
  ↓ Static HTML + Client Components (hydration)
  ↓ Fuse.js (client-side search index)
```

### 5.4 Performance Targets

| Metric | Target |
|--------|--------|
| First Contentful Paint (FCP) | < 1.5s |
| Largest Contentful Paint (LCP) | < 2.5s |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Time to Interactive (TTI) | < 3.5s |
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 90+ |
| Lighthouse SEO | 95+ |

### 5.5 Image Strategy

- Hero images: Unsplash URLs with `?w=1200&q=80` for optimized delivery
- Next.js `<Image>` component for automatic optimization, lazy loading, and responsive sizing
- YouTube thumbnails loaded from `img.youtube.com` (no API key needed)
- Category icons: Lucide React (SVG, tree-shaken)

---

## 6. Design System

### 6.1 Theme

| Token | Dark (Default) | Light |
|-------|---------------|-------|
| Background | #0a0a0f | #fafafe |
| Foreground | #f0f0f5 | #111118 |
| Card | #12121a | #ffffff |
| Border | #1e1e2e | #e2e2ee |
| Muted | #8888a0 | #666680 |
| Accent | #6366f1 | #6366f1 |

### 6.2 Typography

- **Font:** Inter (Google Fonts)
- **Headings:** Bold, tight tracking
- **Body:** Regular, relaxed leading
- **Scale:** text-sm (14px) → text-base (16px) → text-lg (18px) → text-xl+ (headings)

### 6.3 Components

| Component | Purpose |
|-----------|---------|
| TopicCard | Primary content card — image, title, summary, metadata |
| Badge | Category/difficulty labels — color-coded |
| SearchBar | Text input with search icon — standard and large variants |
| CategoryGrid | Icon grid for browsing categories |
| FactChips | Stacked fact cards with lightbulb icons |
| QuizBlock | Interactive multiple-choice quiz with score |
| VideoEmbed | Lazy YouTube embed — thumbnail → iframe on click |
| HeroSection | Animated landing section with gradient background |

### 6.4 Interactions

- Card hover: translate-y -4px + subtle glow shadow
- Page load: staggered fade-in (Framer Motion)
- Quiz: green/red feedback on answer selection
- Video: thumbnail click → iframe load (no autoplay on page load)
- Mobile: hamburger menu with animated slide-down

---

## 7. SEO & Metadata

### 7.1 Page Titles

| Page | Title Format |
|------|-------------|
| Home | Curiosity — Learn Anything in 30 Seconds |
| Topic | {Topic Title} — Curiosity |
| Category | {Category Name} — Curiosity |
| Explore | Explore — Curiosity |
| Search | Search — Curiosity |

### 7.2 Meta Tags (per topic)

- `<meta name="description">` — Topic summary
- `<meta property="og:title">` — Topic title
- `<meta property="og:description">` — Topic summary
- `<meta property="og:image">` — Hero image URL

### 7.3 Static Generation

All topic and category pages are pre-rendered at build time via `generateStaticParams()` for optimal SEO and performance.

---

## 8. Deployment & Infrastructure

### 8.1 Hosting

- **Platform:** Vercel (free tier)
- **Build:** `next build` (static generation)
- **CDN:** Vercel Edge Network (automatic)
- **Custom domain:** Optional (free with Vercel)

### 8.2 Cost Breakdown

| Service | Cost |
|---------|------|
| Vercel hosting | $0 (free tier: 100GB bandwidth) |
| Unsplash images | $0 (free API, attribution) |
| YouTube embeds | $0 |
| NASA APIs | $0 (free, public) |
| Wikipedia API | $0 (free, public) |
| Domain (optional) | $0–12/year |
| **Total** | **$0/month** |

---

## 9. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Unsplash rate limits | Images fail to load | Use static URLs with dimensions, cache aggressively |
| Content quality | Users lose trust | Hand-craft and review all featured content |
| Low initial content | Site feels empty | Launch with 30 quality topics, add weekly |
| Vercel free tier limits | Site goes down | Monitor bandwidth; upgrade only if needed |
| Mobile performance | Slow on older phones | Optimize images, lazy load everything, test on real devices |

---

## 10. Roadmap

### Phase 1: MVP (Weeks 1–2) ✅ IN PROGRESS
- [x] Project setup (Next.js + Tailwind + dependencies)
- [x] Core UI components
- [x] Home, Explore, Topic, Category, Search pages
- [x] 10 MDX topics
- [x] Dark/light theme
- [x] Fuzzy search
- [ ] Responsive polish
- [ ] Deploy to Vercel

### Phase 2: Content Expansion (Weeks 3–4)
- [ ] Add 20 more hand-crafted topics (total: 30)
- [ ] Wikipedia API integration for broader discovery
- [ ] NASA APOD on home page
- [ ] SEO optimization (OG images, sitemap)

### Phase 3: Engagement (Weeks 5–6)
- [ ] Bookmarks (localStorage)
- [ ] "Suggest a Topic" form
- [ ] Reading progress tracker
- [ ] Share buttons with OG card preview

### Phase 4: Growth (Month 2+)
- [ ] PWA support (installable)
- [ ] Analytics integration
- [ ] Community contributions (topic submissions)
- [ ] Multilingual support

---

## 11. Appendix

### A. Free APIs

| API | Endpoint | Use |
|-----|----------|-----|
| NASA APOD | `https://api.nasa.gov/planetary/apod` | Daily space image |
| NASA Images | `https://images-api.nasa.gov/search` | Space topic images |
| Wikipedia | `https://en.wikipedia.org/api/rest_v1/page/summary/{title}` | Topic summaries |
| Open Trivia DB | `https://opentdb.com/api.php` | Quiz questions |

### B. Content Template (MDX)

```yaml
---
title: "Topic Title"
slug: "topic-slug"
category: "category-slug"
summary: "50-80 word engaging summary."
heroImage: "https://images.unsplash.com/photo-xxx?w=1200&q=80"
facts:
  - "Fact 1"
  - "Fact 2"
  - "Fact 3"
tags: ["tag1", "tag2", "tag3"]
difficulty: "beginner"
youtubeId: "VIDEO_ID"
quiz:
  - question: "Question?"
    options: ["A", "B", "C"]
    answer: 0
featured: true
---

Dive deeper content in markdown...
```
