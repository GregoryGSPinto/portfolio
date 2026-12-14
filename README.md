<div align="center">

# Portfolio

**Single-page technical portfolio, built and maintained like a product**

[![Next.js 16](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000?logo=vercel)](https://portfolio-gregory-tau.vercel.app)

[Live site](https://portfolio-gregory-tau.vercel.app) · [Architecture](#architecture) · [Decisions](#technical-decisions) · [Run locally](#run-locally)

</div>

---

## Purpose

A portfolio for a solution architect should show how the author thinks, not only what the author built. This site presents the architecture of the products I work on (multi-tenant SaaS on Postgres RLS, embedded payments, an AI agent with tiered autonomy), the decisions behind them, and the products themselves, in Portuguese and English, on one fast page.

The codebase follows the same rules as the products: typed content, one quality gate before every deploy, no invented numbers, and no feature that is not working.

## Architecture

```
Browser
  │
  ├── /                     Static home (App Router, built at compile time)
  │     Hero · Capabilities · Architecture · Decisions · Gallery
  │     Projects · Writing · About · Contact
  │     └── AIChatbot       lazy client component, behind a feature flag
  │
  ├── /blog/[slug]          MDX article, compiled on the server
  ├── /feed.xml             RSS 2.0 route handler
  ├── /sitemap.xml          generated from the post list
  │
  └── /api
        ├── chat            Claude Messages API proxy (key stays on the server)
        ├── og              Open Graph image, rendered with @vercel/og
        ├── contact         Resend email + honeypot (not wired to the current page)
        └── github-stack    repo language/framework radar, 1 h cache (not wired)
```

**Content layer.** All copy lives in `lib/data/home.ts`. Portuguese is the source of truth and the English tree is typed against it, so a missing translation fails `tsc`. The language follows the browser on first visit and the toggle is saved in `localStorage` (`context/LangContext.tsx`).

**Theme.** Colors are CSS custom properties in `app/globals.css`. Dark is the default; light comes from one `prefers-color-scheme` media query. No toggle, no theme script, no flash of the wrong theme.

**Motion.** One component (`components/layout/Motion.tsx`) with a single `IntersectionObserver` reveals `[data-r]` blocks and sets `html[data-scrolled]` only when a threshold is crossed. It animates only `transform` and `opacity` and does nothing under `prefers-reduced-motion`. Framer Motion is loaded only with the lazy chat widget.

## Technical decisions

| Decision | Choice | Why |
|----------|--------|-----|
| Page model | One static page plus MDX articles | A reviewer reads one page. Old `/projects` and `/blog` routes redirect to home anchors (`next.config.ts`), so shared links keep working. |
| i18n | Client context, typed PT/EN trees | No locale routing for a single page; the compiler enforces parity between languages. |
| Browser translation | `google: notranslate` meta | Auto-translation rewrote React text nodes and caused hydration errors (#418); the site ships its own toggle. |
| AI chat | Server route calling the Claude API, last 10 messages, 300 max tokens | The API key never reaches the client; the context window and output size are capped; the system prompt limits answers to public professional facts. Off by default (`NEXT_PUBLIC_CHATBOT_ENABLED`). |
| Theme | OS preference only | Removes a toggle, a script and a class of hydration bugs. |
| Motion | Native `IntersectionObserver` | Smaller bundle than an animation library for scroll reveals. |
| SEO | JSON-LD (Person, WebSite, BlogPosting, CreativeWork), OG images, RSS, sitemap | Structured data for search and link previews without a CMS. |
| Deploy | Manual. Git auto-deploy is off in `vercel.json` | Nothing reaches production before `pnpm check` passes and the change is reviewed. |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · `next-mdx-remote` with `remark-gfm` and `rehype-slug` · `@vercel/og` · Resend · Claude API · Vercel Analytics and Speed Insights · Geist, Geist Mono and Instrument Serif via `next/font`.

## Run locally

Requires Node 20+ and pnpm.

```bash
git clone https://github.com/GregoryGSPinto/portfolio.git
cd portfolio
pnpm install
cp .env.example .env.local   # every variable is optional
pnpm dev                     # http://localhost:3000

pnpm check                   # typecheck + lint (zero warnings) + build
```

| Variable | Used by | Required |
|----------|---------|----------|
| `NEXT_PUBLIC_CHATBOT_ENABLED` | shows the chat widget | No (default off) |
| `ANTHROPIC_API_KEY` | `/api/chat` | Only with the chat on |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | `/api/contact` | No |
| `GITHUB_TOKEN` | `/api/github-stack` rate limit | No |

## Project structure

```
app/              layout, home, blog/[slug], feed.xml, sitemap, robots, api/*
components/home/  one component per home section
components/layout Navbar, Footer, Motion, SkipLink
components/seo/   JSON-LD generators
context/          LangContext (PT/EN)
lib/data/         typed content: home, products, experience, i18n
content/blog/     MDX articles
```

## Status

Live and maintained. Open items: the decision records shown on the page are still drafts under review, and the contact and GitHub-stack routes are kept in the code but not used by the current page.

## Author

**Gregory Guimarães** · Founder & Solution Architect @ Verdor

[GitHub](https://github.com/GregoryGSPinto) · [LinkedIn](https://www.linkedin.com/in/mqt-gregory/) · [portfolio-gregory-tau.vercel.app](https://portfolio-gregory-tau.vercel.app)
