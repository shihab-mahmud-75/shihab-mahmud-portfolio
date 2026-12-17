# Shihab Mahmud — Portfolio Website

A premium dark editorial one-page portfolio for **Shihab Mahmud**, WordPress Developer & Web Designer based in Sylhet, Bangladesh.

Plain HTML, CSS and JavaScript — **no build step**. Ready to push to GitHub and deploy on Vercel as a static site.

## Structure

```
portfolio-site/
├── index.html        # All page content and sections
├── styles.css        # All styling (dark plum + violet→pink→coral gradient)
├── script.js         # Progress bar, scroll reveal, mobile menu, FAQ accordion
├── assets/
│   └── profile.jpg   # Hero portrait (replace with a higher-resolution photo when available)
└── README.md
```

## Sections

1. Hero — name, tagline, WhatsApp / View Work buttons, arch portrait with floating glass badges
2. Skills marquee — WordPress ✦ Elementor ✦ WooCommerce ✦ AI Automation ✦ Website Design ✦ Digital Business
3. `01 — Services` — bento grid of service cards
4. `02 — About` — intro, info list, qualitative highlights band
5. `03 — Selected Work` — case-study cards (placeholders for now, see TODOs)
6. `04 — Journey` — "How I work" 4-step process
7. `05 — FAQ` — accordion
8. `06 — Contact` — WhatsApp / email buttons and social pills
9. Footer

## Deploying

**GitHub → Vercel (recommended):**

1. Create a new GitHub repository and push this folder's contents to it.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**. No build command, no output directory — Vercel serves `index.html` directly.
4. Deploy. Optionally add a custom domain in Vercel project settings.

**Local preview:** open `index.html` in a browser, or run any static server, e.g. `npx serve .`

## TODO placeholders — replace before/after launch

These are marked with `TODO` comments in `index.html`:

- [ ] **WhatsApp number** — two "Chat on WhatsApp" buttons currently use `href="#"`. Replace with the real link, e.g. `https://wa.me/8801XXXXXXXXX`.
- [ ] **Email** — "Send an Email" button uses `href="#"`. Replace with `mailto:your@email.com`.
- [ ] **Social links** — Facebook / LinkedIn / X / GitHub pills use `href="#"`. Replace with real profile URLs.
- [ ] **Project screenshots** — the four Selected Work cards are elegant placeholders labelled "Case study coming soon" (the real projects currently run on localhost). To publish one: save the screenshot into `assets/`, replace the `.work-thumb` placeholder div with `<img src="assets/project-name.jpg" alt="Screenshot of …">`, and swap in the real title, description and category pills. Instructions are in an HTML comment above the work grid.
- [ ] **Portrait photo** — `assets/profile.jpg` is a small 150×150 image, so the arch portrait will look soft on large screens. Drop in a higher-resolution portrait (ideally 800×1000 or larger) with the same filename.
- [ ] **Open Graph URL/image** — after deploying, add `og:url` (live domain) and `og:image` (full URL to a share image) in the `<head>` of `index.html`.

## Notes

- Fonts (Fraunces, Inter, JetBrains Mono) load from Google Fonts — an internet connection is needed for exact typography; fallbacks are defined.
- No invented stats, project counts, testimonials or prices are used anywhere. Add real numbers only when they're true and Shihab approves them.
- Accessibility: semantic HTML, alt text, visible focus states, `aria-expanded` on menu/FAQ, and `prefers-reduced-motion` support.
- Fully responsive with a mobile overlay menu.
