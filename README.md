# arena.ai — 500 Birds Experience (Gz Farms)

Digitisation of the Google Doc **“500birds experience”**: a handwritten broiler
diary + the printed *Gz Farms Broiler Chicken Performance Sheet* for a
500-bird Ross batch, photographed together with Ross/Nutri pamphlet pages.

## What's here

| Path | What it is |
|---|---|
| `index.html` + `assets/` | The flock tracker web app (Dashboard, Daily Records, Days 1–35 Programme, Experience Diary, Ross Standard & Guidance). No build step, no dependencies. |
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

## Please confirm (see transcription §7)

The `…/26` year (assumed 2026), the placed-bird numbers (540 header vs
“500 birds” vs 509 on Day 1), feed bag weights (only “#n” units are written),
weekly bird weights (none recorded yet — the sheet's Weight column was
crossed out for Stress Pack), and a handful of hard-to-read handwritten items
marked `[?]`.
