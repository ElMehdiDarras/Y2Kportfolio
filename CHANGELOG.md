# Portfolio v3.0 — Changelog

## Overview

Complete overhaul of Elmehdi Darras's personal portfolio to a **Y2K retro aesthetic** with a **Deep Teal (#2C3E50)** color scheme, interactive elements, and bilingual (EN/FR) support.

---

## Global Changes

### Color Scheme
- Swapped all accent colors to **Deep Teal (`#2C3E50`)** for borders, nav links, badges, and headings
- Kept peach crosshatch background (`#F5D5D0`)
- Updated hover states, active states, and text colors throughout

### Bilingual Language Toggle (EN/FR)
- **Fixed top-right** of every page, always visible
- Active language is visually highlighted (teal background + bold)
- Persists across pages via `localStorage`
- All page content has `data-en` / `data-fr` attributes: nav links, headings, tagline, bio, bio links, contact intro, contact card links, RPG class text

### Floating Mail GIF (Bottom-Right)
- Bouncing pixel mail envelope on **every page**
- Clickable — opens `mailto:elmehdiidarras@gmail.com`
- Hover reveals "contact me!!!!" tooltip (above the GIF)
- Tooltip translates to French when FR is selected

### Vinyl Music Player (Bottom-Left)
- Fixed floating component with vinyl GIF
- Plays/pauses MGMT — Kids on click
- No spinning animation (static GIF)

### Navigation Bar
- Centered with bracket-style links: `[ Home ] [ Experience ] [ Projects ] [ Contact ]`
- Language toggle separated from nav, fixed to top-right corner

---

## Page-Specific Changes

### index.html (Homepage)
- Hero section with name, tagline, and bio paragraph
- Bio links: `[View My Work]`, `[Let's Connect]`, `[Download CV]`
- CV modal — slide-down modal with download/view-in-browser links
- All content is bilingual

### experience.html
- **RPG Stats Section** — pixel avatar + animated progress bars (HP, MANA, ATK, DEF, XP)
- Formation section (education history)
- Professional experience entries with tech badges
- Skills grid (Full-Stack, Databases, Data & Analytics)
- **Certifications section** — list with proper padding (items no longer stuck to border)

### projects.html
- Project cards with descriptions and tech badges
- CTA links for each project

### contact.html
- Large bouncing pixel mail GIF at top
- Contact cards (Email, LinkedIn, GitHub) with bilingual action links
- Removed phone section and "Why Work With Me?" section

---

## Technical Details

### Files Modified
| File | Changes |
|------|---------|
| `styles.css` | Complete rewrite — Deep Teal theme, RPG stats, CV modal, vinyl player, mail animations, responsive design |
| `script.js` | Language toggle, CV modal, vinyl player, RPG bar animation, agent trap |
| `index.html` | Bio links, CV modal, vinyl, mail float, lang toggle, agent trap |
| `experience.html` | RPG stats, certifications, bilingual content, mail float |
| `projects.html` | Bilingual nav/content, mail float |
| `contact.html` | Bilingual content, pixel mail, mail float |
| `server.py` | No-cache HTTP server with `allow_reuse_address` |

### Tech Stack
- Pure **HTML / CSS / Vanilla JavaScript** (~140 lines JS)
- No frameworks or build tools
- Custom Python dev server with no-cache headers

### Hidden Feature: Agent Trap
- HTML comment bait + hidden button for AI agent detection
- Console warnings + on-screen "GOTCHA" modal when triggered
- Detection counter stored in `localStorage`

---

*Last updated: February 15, 2026*
