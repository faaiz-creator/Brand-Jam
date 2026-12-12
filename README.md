# Brand Jam — Team REQUIM

**Which giant will your brand take on?**  
A 60-second, mobile-first web game built for **The Next Bet × Jammie** problem statement by **Team REQUIM**.

---

## Problem Statement

Marketing today is fragmented across agencies, creators, AI tools, and scattered briefs. **Jammie** (`jammie.ai`, backed by ShopOS) is the single source of truth where a brand's brain lives.

**The Goal:**  
Build a web app or web game that goes viral on Instagram or LinkedIn and drives players to join Jammie's waitlist—without a sign-up wall, working smoothly on a phone, and delivering a share-worthy result in under a minute.

---

## How the Viral Flywheel Works

1. **See it:** Someone scrolls past a friend's Founder Card on Instagram or LinkedIn and gets curious.
2. **Try it:** They tap the link and land straight in the game—no sign-up, mobile-ready.
3. **Get a result:** In ~60 seconds, they walk the Jam Road and receive a personalized **Founder Card** showing which giant their brand takes on.
4. **Post it:** One-tap sharing with a link preview and **"Made with Jammie"** branding + waitlist link.
5. **Others see it:** Followers tap the post, play for themselves, and keep the wheel turning.

---

## Project Structure

- `index.html` — Self-contained single-file game (embedded fonts, CSS, and JavaScript).
- `og.png` — Open Graph preview image (`1200×630`) for social sharing.

---

## Configuration

Before deploying, update the configuration block in `index.html`:

- `og:image` meta tag: set to the full `https://...` URL of `og.png` after hosting.
- `TEAM_TAG`: your team referral tag.
- `WAITLIST_URL`: destination URL for the Jammie waitlist CTA.
- `SITE_URL`: live deployed URL (falls back to current page URL if empty).
- `TRACK_URL`: optional Google Apps Script URL for shared analytics/counters.

---

## Team

**REQUIM** — Built for **#TheNextBet × Jammie**
