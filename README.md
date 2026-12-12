# Brand Jam — Team REQUIM

> **Which giant will your brand take on?**  
> A 60-second, mobile-first viral web game built for **The Next Bet × Jammie** by **Team REQUIM**.

---

## The Problem

Marketing today is broken. A brand works with an agency, ten creators, three AI tools, and a freelancer—and every single one of them needs the same brief, customer, competitors, and brand voice again and again.

**Jammie** (`jammie.ai`, backed by ShopOS) is the single source of truth where a brand's brain lives.  
**Our Goal:** Build a web game that spreads organically on Instagram and LinkedIn, requires zero sign-up, works on any phone in under 60 seconds, and turns every player into a distribution channel for Jammie's waitlist.

---

## Why It Wins (The Viral Flywheel)

1. **See it** — A founder or marketer scrolls past a friend's bold **Founder Card** on Instagram Stories or LinkedIn.
2. **Try it** — One tap lands them straight in the game. No sign-up wall, no friction, mobile-first.
3. **Get a result** — Within 60 seconds, they walk the Jam Road and get a personalized, ego-flattering **Founder Card** showing which giant their brand takes on.
4. **Post it** — One-tap sharing with a rich Open Graph preview (`og.png`) and **"Made with Jammie"** attribution + waitlist link.
5. **Others see it** — Followers tap the link, land directly in the game, and keep the wheel spinning.

---

## Judge Q&A Alignment

- **Why would someone post this?**  
  The **Founder Card** is a status-worthy identity artifact—founders and marketers love sharing what kind of giant-killer their brand is.
- **How is Jammie embedded?**  
  Every result and share carries **"Made with Jammie"** and a direct waitlist CTA with team referral tracking (`TEAM_TAG`).
- **How are numbers tracked?**  
  The backend exposes `/api/track` and `/api/stats` to measure total plays, referral-driven plays (`fromShare`), and waitlist conversions (`waitlistClicks`).

---

## Project Architecture

```text
brand-jam-site/
├── frontend/
│   ├── index.html      # Self-contained 60-second HTML5 game (fonts, CSS, JS)
│   └── og.png          # 1200×630 Open Graph preview image for social sharing
├── backend/
│   ├── server.js       # Zero-dependency Node.js server (static + /api/track & /api/stats)
│   └── package.json    # Backend manifest & start script
└── README.md
```

---

## Quick Start

### Run Locally (Frontend + Backend)

```bash
cd backend
npm start
```

Open `http://localhost:3000` in your browser.

### API Endpoints

- `GET /api/stats` — Returns `{ plays, fromShare, waitlistClicks, updatedAt }`.
- `POST /api/track` — Accepts `{ "event": "play" | "from_share" | "waitlist" }`.

---

## Team

**REQUIM** — Built for **#TheNextBet × Jammie**
