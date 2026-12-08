# Tip Calculator

A fast, free tip calculator. Enter the bill, slide the tip percentage, split it between friends — and see exactly what everyone owes, live as you type.

**Try it live:** https://rohan-rusho.github.io/tip-calculator/

## Features

- **Bill amount** — type any amount, with a currency prefix
- **Tip % slider + presets** — 0–30% slider plus one-tap presets (10/15/18/20/25%)
- **Split by people** — stepper from 1 to 20 people
- **Per-person total** — the headline number, plus tip amount and total with tip
- **Live update** — every number recalculates the moment anything changes; no calculate button

## Example

$100 bill, 15% tip, 2 people → $15.00 tip, $115.00 total, **$57.50 each**.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser — there is no build step and no dependency beyond Google Fonts.

## Deploy

Static site — drop the folder on any static host (GitHub Pages, Netlify, Vercel) and it works.

## Tech

Plain HTML, CSS and JavaScript. Zero dependencies except Google Fonts.
