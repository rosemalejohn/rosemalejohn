---
name: Rosemale-John — Personal Engineering Portfolio
description: A bold, dark-only portfolio in black and signal yellow, with heavy expanded display type and a numbered, editorial rhythm.
colors:
  bg: "#0a0a0a"
  bg-raised: "#111111"
  card: "#151515"
  card-hover: "#1b1b1b"
  ink: "#f5f4ee"
  ink-soft: "#c9c8c0"
  muted: "#8e8d86"
  line: "#242424"
  line-strong: "#3a3a3a"
  yellow: "#ffd60a"
  yellow-hover: "#ffe14d"
  on-yellow: "#0a0a0a"
typography:
  display: "Archivo (variable, wdth 110–115%), 800–900, uppercase for page and section titles"
  body: "Geist, sans-serif"
  utility: "Geist Mono — eyebrows, indices, dates, tech chips"
  body-size: "16px; leads 17–19px"
  hero-size: "clamp(2rem, 9.2cqi, 6.25rem), sized to its column via container query"
  section-heading-size: "clamp(2rem, 4.4vw, 3.5rem)"
---

## Direction

Dark mode only — black and yellow. `next-themes` is forced to `dark`; there is no toggle. Yellow is the single accent, reserved for actions, current/selected state, section indices, and emphasis lines in headings (`<em>` inside h1/h2 renders yellow, not italic). Anything placed on yellow uses `--on-yellow`. Logos and photography keep their own colors; the portrait is in full color with a hard yellow offset shadow that lifts on hover.

## Layout

The header is a floating, blurred capsule: yellow-ringed avatar with name and role, a segmented nav (current page as a yellow pill), live Philippines time, and a yellow "Let’s talk" pill. Below 760px it becomes a rounded card with the nav on a second row. The shell caps at 1240px with a fluid `--gutter` (20–56px).

The home page opens with a two-column hero (headline + lead + actions beside the portrait), a four-up stat strip built only from real facts, and a full-bleed yellow ticker of capabilities separated by `//` (decorative, `aria-hidden`). Sections follow with plain `SectionHeading`s (no index numbers) and close on a full yellow contact block.

## Main content: inside the work


Selected products are explored through `ProjectExplorer`. Desktop uses a product list beside one contextual detail panel; phones below 701px use a labelled native select. Selection changes purpose, actual contribution, engineering focus, technologies, and public destination together. Buttons expose pressed state and remain keyboard-operable; a polite status region announces the selected project without moving focus. The direct external links remain in the desktop product list, and the active project always has an explicit Open project link. The full server-rendered archive remains reachable for all 13 projects. Archive entries also render category, role, contribution, focus, and platform context from the same projectStories source wherever notes are available, so featured products carry the same detail on both pages. Keep unsourced projects limited to their verified summaries and technologies.

Stories in `app/data/project-stories.ts` use the supplied resume and existing project data. Keep product purpose distinct from individual contribution. The Move With Us 300K+ monthly active user figure describes platform scale. No screenshots, ownership claims, or outcomes are invented.

A short two-column background section leads into native career disclosures. Appetiser starts expanded; older roles can be opened independently. Preserve all resume-based highlights, initiatives, dates, locations, and the prior Cloudology entry. The full toolkit uses horizontal category rows on desktop and stacks on phones. Recommendation wording stays verbatim. A compact charcoal contact section closes the page.

All styling lives in `app/globals.css`, grouped by section.

## Type and accessibility

Body copy is at least 16px. Muted text (#8e8d86 on #0a0a0a) stays above 4.5:1. Focus rings are 2px yellow, switching to black inside yellow surfaces. The skip link focuses main. Decorative icons, logos, the ticker, and section indices are hidden from assistive technology.

## Motion

Hero and archive intro rise in once on load; the project detail panel eases in on change. The ticker scrolls continuously (pauses on hover). Career entries, initiatives, and the full recommendation expand with native details-content transitions. All motion is opt-in through `prefers-reduced-motion: no-preference` and fully disabled for reduced motion.

## Content rules

Preserve real career facts, project descriptions, destinations, technology names, and recommendations. Hero stats must stay factual (start year, archive count, the Move With Us platform figure, timezone). Avoid invented metrics, product screenshots, or credentials.

## Share card and icons

Link previews (Facebook, Messenger, Instagram DMs, iMessage, WhatsApp, Telegram, X) use `app/opengraph-image.tsx`: a 1200×630 card in the site's black and yellow, with the sticker portrait, the hero headline and the capabilities strip. It is rendered at build time with `next/og` and re-encoded as a baseline JPEG (~115KB) because the PNG lands at WhatsApp's ~300KB preview limit. `twitter-image.tsx` and the `/projects` copies re-export it; `/projects` needs its own because setting `openGraph` on a page drops inherited images. `icon.tsx` (yellow "RJ" tile) and `apple-icon.tsx` (black tile, yellow "RJ.") replace the old favicon. Satori can't read woff2 or variable fonts, so static TTFs (Archivo Black, Geist Mono) live in `assets/fonts/` with their OFL licences. When the hero headline, colors or portrait change, update the card too.
