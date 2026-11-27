# Arunika — Atlas Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dftaufiq/arunika-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dftaufiq/arunika-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

National statistics site for Indonesia, 2015–2024. 38 provinces, 24
indicators, 8 pages — every figure with its source and year.

- National figures: World Bank, World Development Indicators (verified
  live via the World Bank API, 27–28 Nov 2026; WDI codes shown on page).
- Province figures: BPS (Badan Pusat Statistik), mid-2025 estimates.
- Static files under `app/` — vanilla JS + hand-written CSS, no framework,
  no network requests. Charts are hand-drawn SVG.
- Preview: `node serve.ts`, then open http://localhost:8080
- Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

Entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
(`best-national-statistics-site-20261126-0539`), R3 resubmit — the R2 entry
ranked #436/5,473, below the interim cut of 40.
