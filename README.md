# arena.ai — 500 Birds Experience (Gz Farms)

Digitisation of the Google Doc **“500birds experience”**: a handwritten broiler
diary + the printed *Gz Farms Broiler Chicken Performance Sheet* for a
500-bird Ross batch, photographed together with Ross/Nutri pamphlet pages.

## What's here

| Path | What it is |
|---|---|
| `index.html` + `assets/` | The flock tracker web app (Dashboard, Daily Records, Days 1–35 Programme, **Master Sheets · 6 Weeks with live feed budget**, Experience Diary, Ross Standard & Guidance). No build step, no dependencies. |
| `docs/nutri-ross-local-programme.md` | The governing local manual (Ross Breeders Zambia × Nutri Feeds guideline, May 2026): Nutri 3-phase feeding (Starter 0–18d/800g, Grower 19–28d/1,200g, Finisher 29–market/1,500–2,000g), bags table for 500 (8+12+15=35×50kg), local brooding temps, lighting programme, per-100 equipment counts, stocking densities and hatchery vaccination programme. |
| `docs/master-sheets-6-weeks.md` | Printable master clean sheets for the full 6-week programme (brooding → market), Ross-standard targets, feed-budget-by-week for 500 birds, vaccination-day routine, daily checklists and a weekly record strip. |
| `docs/feeder-drinker-numbers.md` | Ross feeder/drinker allowances calculated for 500 birds (brooding trays/bells/minis/nipples + pan/tube/trough/bell post-brooding), over-population verdict by equipment, and a 2-minute count-your-own worksheet. The Master Sheets tab has a live calculator. |
| `docs/feeding-schedule-timewise.md` | Ross-aligned (Aviagen Handbook/Pocket Guide + open-sided guide) timewise feeding schedule: placement-day hours, Days 4–7, standing daily clock Days 8–42 with 04:30 anti-fight top-up and once-daily clear-and-refill, lighting clock, phase-change blending and catching withdrawal. |
| `docs/transcription.md` | Faithful transcription of every handwritten note, the Days 1–28 performance sheet and the medication/temperature programme chart, with hard-to-read items flagged `[?]` and a “things to confirm” list. |
| `docs/source/500birds-experience.pdf` | The original uploaded PDF (photos of the notebook, performance sheet and pamphlet) for traceability. |

## Run it

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(or any static file server). Editing a count in **Daily Records** updates the
dashboard charts immediately and saves in the browser (`localStorage`);
use **Export CSV / JSON** on the Dashboard tab for a portable backup.

## Transcribed batch at a glance

- **Batch 500**, Ross Breeders, Nutri Feeds (Starter → Grower #9 → Finisher #19/#20)
- Day 1 = **18/11/26** (sheet counts start at 509; header says 540 — flagged in the transcription)
- Records transcribed to **Day 28 (15/12/26): 494 birds** — 15 lost from the
  Day 1 count (3.0%), worst week was Week 4 amid heat-stress comments
- Vaccines: Gumboro D11 & D18, Newcastle D14 & D21, Newcastle Booster D22+
- Programme chart transcribed for Days 1–35 (Stress Pack / Water / Boosting,
  35 °C → 21 °C, trays → hanging feeders, small → big drinkers, lighting plan)
- Ross breed standard (2022 objectives, from the pamphlet): cumulative
  mortality 1.0 % → 3.5 % and 213 g → 2998 g by Week 6

## Master sheets & the feed-overuse question

Each batch *does* carry a bags budget: **expected bags = chicks placed ×
cumulative feed per bird to target ÷ bag kg**. For 500 placed on the Ross
curve (213 g → 2998 g, Weeks 1–6), the planning budget is ≈2,475 kg total
≈ **50 × 50 kg bags** (99 × 25 kg), split 1.8 / 6.0 / 14.5 / 24.5 / 36.5 / 49.5
cumulative by week. The Master's Sheets tab computes this live for your
real bag size / placed number / market target and flags “bags ahead +
weight behind” (overuse/conversion failure) weekly — with implied FCR once
you enter a sampled weight. Last batch's recorded units (#2/#6/#11/#21 at
Weeks 1–4) sit *behind* the 50 kg curve to Day 28, suggesting the overuse
occurred in Weeks 5–6 while chasing weight; confirm your bag kg and final
Week 5–6 totals to pinpoint it (see `docs/master-sheets-6-weeks.md` §1, §10).

## Please confirm (see transcription §7)

The `…/26` year (assumed 2026), the placed-bird numbers (540 header vs
“500 birds” vs 509 on Day 1), feed bag weights (only “#n” units are written),
weekly bird weights (none recorded yet — the sheet's Weight column was
crossed out for Stress Pack), and a handful of hard-to-read handwritten items
marked `[?]`.
