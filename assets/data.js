/* Seed data transcribed from "500birds experience" (see docs/transcription.md).
   Dates in the notes are written like 18/11/26; expanded here to 2026 — confirm the year. */

window.FARM = {
  name: "Gz Farms",
  tagline: "Farm Fresh. Always",
  title: "500 Birds Experience",
  batch: "500",
  hatchery: "Ross Breeders",
  feedBrand: "Nutri Feeds",
  headerPopulation: 540,      // written on the printed sheet header
  batchNameCount: 500,        // the batch is called "500 birds"
  day1Count: 509,             // first count actually written on the sheet
  placedDate: "2026-11-18",
  sourceDoc: "docs/source/500birds-experience.pdf",
  transcription: "docs/transcription.md",
};

/* Daily records transcribed from the Gz Farms performance sheet.
   feed = the "#n" bag/unit numbers exactly as written (no bag weight is stated in the doc).
   stress = Stress Pack column (the printed "Weight" column was crossed out by hand).
   Fields marked with [?] in transcription.md are best readings — edit them in the app. */
window.SEED_RECORDS = [
  { day: 1,  date: "2026-11-18", population: 509, vaccine: "",                  feed: "#1",       stress: 1, weightG: null, comment: "Came Dead" },
  { day: 2,  date: "2026-11-19", population: 508, vaccine: "",                  feed: "#1",       stress: 1, weightG: null, comment: "Huddled death" },
  { day: 3,  date: "2026-11-20", population: 508, vaccine: "",                  feed: "#1",       stress: null, weightG: null, comment: "" },
  { day: 4,  date: "2026-11-21", population: 508, vaccine: "",                  feed: "#1",       stress: null, weightG: null, comment: "" },
  { day: 5,  date: "2026-11-22", population: 507, vaccine: "",                  feed: "#2",       stress: null, weightG: null, comment: "Heat Caused 40°C [?]" },
  { day: 6,  date: "2026-11-23", population: 506, vaccine: "",                  feed: "#2",       stress: null, weightG: null, comment: "Found Dead Morning" },
  { day: 7,  date: "2026-11-24", population: 506, vaccine: "",                  feed: "#2",       stress: null, weightG: null, comment: "" },
  { day: 8,  date: "2026-11-25", population: 506, vaccine: "",                  feed: "#3",       stress: null, weightG: null, comment: "" },
  { day: 9,  date: "2026-11-26", population: 506, vaccine: "",                  feed: "#3",       stress: null, weightG: null, comment: "Fire Accident (Burned Chick)" },
  { day: 10, date: "2026-11-27", population: 505, vaccine: "",                  feed: "#4",       stress: 1, weightG: null, comment: "Hatchery / Brooding Mistake (Possible Cause of Death)" },
  { day: 11, date: "2026-11-28", population: 504, vaccine: "Gumboro",           feed: "#5",       stress: 1, weightG: null, comment: "" },
  { day: 12, date: "2026-11-29", population: 504, vaccine: "",                  feed: "#5",       stress: null, weightG: null, comment: "" },
  { day: 13, date: "2026-11-30", population: 503, vaccine: "",                  feed: "#6",       stress: null, weightG: null, comment: "Burned Chick Died" },
  { day: 14, date: "2026-12-01", population: 503, vaccine: "Newcastle",         feed: "#6",       stress: 1, weightG: null, comment: "" },
  { day: 15, date: "2026-12-02", population: 503, vaccine: "",                  feed: "#7",       stress: 1, weightG: null, comment: "" },
  { day: 16, date: "2026-12-03", population: 502, vaccine: "",                  feed: "#8",       stress: null, weightG: null, comment: "Found Dead Morning" },
  { day: 17, date: "2026-12-04", population: 501, vaccine: "",                  feed: "—",        stress: 1, weightG: null, comment: "#9 was Grower (written under sheet)" },
  { day: 18, date: "2026-12-05", population: 501, vaccine: "Gumboro",           feed: "#9",       stress: null, weightG: null, comment: "" },
  { day: 19, date: "2026-12-06", population: 501, vaccine: "",                  feed: "#10",      stress: 1, weightG: null, comment: "" },
  { day: 20, date: "2026-12-07", population: 501, vaccine: "",                  feed: "#10",      stress: null, weightG: null, comment: "" },
  { day: 21, date: "2026-12-08", population: 500, vaccine: "Newcastle",         feed: "#11",      stress: 1, weightG: null, comment: "UNKNOWN DEATH (margin: “Evaristo”)" },
  { day: 22, date: "2026-12-09", population: 499, vaccine: "Newcastle Booster", feed: "#12/13",   stress: 2, weightG: null, comment: "LOOKING SICK" },
  { day: 23, date: "2026-12-10", population: 499, vaccine: "Newcastle Booster", feed: "#14",      stress: 1, weightG: null, comment: "? ? ?" },
  { day: 24, date: "2026-12-11", population: 497, vaccine: "Newcastle Booster", feed: "#15 [?]",  stress: null, weightG: null, comment: "" },
  { day: 25, date: "2026-12-12", population: 496, vaccine: "Newcastle Booster", feed: "#16/#17 [?]", stress: 1, weightG: null, comment: "HEAT RELATED ?" },
  { day: 26, date: "2026-12-13", population: 495, vaccine: "Newcastle Booster", feed: "#18 [?]",  stress: 1, weightG: null, comment: "Found Dead — Possibly Heat Stress / Fight" },
  { day: 27, date: "2026-12-14", population: 495, vaccine: "Newcastle Booster", feed: "#19/#20 Finisher #1", stress: null, weightG: null, comment: "Possibly Heat Stress/Fight [margin]" },
  { day: 28, date: "2026-12-15", population: 494, vaccine: "Newcastle Booster", feed: "#21",      stress: null, weightG: null, comment: "" },
];

/* Hand-drawn programme chart (Days 1-35): medication, temperature, feeder, drinker, lighting.
   Transcribed in docs/transcription.md §5. Segments are [fromDay, toDay, value]. */
window.PROGRAMME = {
  medication: [
    [1, 6, "Stress Pack"], [7, 8, "Water"], [9, 9, "Stress Pack"],
    [10, 10, "Gumboro Vaccine ★"], [11, 11, "Stress Pack"], [12, 13, "Water"],
    [14, 14, "Stress Pack + Newcastle Vaccine ★"], [15, 15, "Stress Pack"],
    [16, 16, "Water"], [17, 17, "Stress Pack"], [18, 18, "Gumboro Vaccine ★"],
    [19, 20, "Stress Pack"], [21, 21, "Newcastle Vaccine ★"], [22, 35, "Boosting"],
  ],
  temperature: [
    [1, 12, "Starter · 35°C → 32°C"], [13, 14, "32°C"],
    [15, 21, "Starter/Grower · 30°C ↓"], [22, 27, "Grower · ↓ 21°C"],
    [28, 35, "Finisher · Room temp (21°C)"],
  ],
  feeder: [
    [1, 3, "Trays"], [4, 14, "Trough feeder — at chick height"],
    [15, 35, "Hanging feeder(s) — at chick height"],
  ],
  drinker: [
    [1, 8, "Small drinkers (ground height) — at chick height"],
    [9, 14, "Small drinkers — increased height, at chick height"],
    [15, 35, "Big drinker — at chick height, rising"],
  ],
  lighting: [
    [1, 6, "23 hrs"], [7, 10, "14 hrs"], [11, 13, "“Turn off at …” 20 hrs [?]"],
    [14, 16, "— (transition)"], [17, 21, "16 hrs · turn off at 22:00"],
    [22, 28, "18 hrs · turn off at midnight"], [29, 35, "20 hrs · turn off at 02:00"],
  ],
  feedPhase: [
    [1, 14, "Starter"], [15, 17, "Transition to Grower"],
    [18, 26, "Grower (#9 onward)"], [27, 35, "Finisher (#19/#20 onward)"],
  ],
};

/* Dated experience notes — the diary part of the doc. */
window.DIARY = [
  {
    date: "2026-11-18", dateLabel: "18/11/26 · Day 1", week: 1,
    title: "Week 1 brooding space — start small, open up",
    tags: ["Brooding", "Space"],
    points: [
      "1½ window space for the first 5 days (500 birds in the curtained pen).",
      "From Day 5: widen to 2 window spaces.",
      "Week 3: 3 windows used. Week 4 (10/12/26): all space being occupied.",
    ],
  },
  {
    date: "2026-11-18", dateLabel: "Week 1 (undated note)", week: 1,
    title: "Drinker height strategy & feeder/drinker sizing",
    tags: ["Drinkers", "Feeders"],
    points: [
      "Important Notice: Week 1 Drinker Height Increase Strategy, Small Drinkers.",
      "The feeding trays are the perfect height but wrong diameter; the size of the drinkers themselves is the perfect diameter.",
      "Counts at the time: “5 More Trough / 6” and “2 More Drinkers / 14” [reading uncertain].",
      "Tapping the drinkers and feeders alerts the birds to eat and drink — “somehow”!",
      "Chicks cry to alert hunger, cold, heat, distress.",
    ],
  },
  {
    date: "2026-11-25", dateLabel: "25/11/26 · Day 8", week: 2,
    title: "Brazier fire accident — burned chicks",
    tags: ["Brazier / Fire", "Mortality"],
    points: [
      "Bricklaying created fire and burned chicks due to brazier overload.",
      "Avoid overpacking the brazier with fire… [note continues off-photo]",
      "On the sheet: Day 9 “Fire Accident (Burned Chick)”, Day 13 “Burned Chick Died”.",
    ],
  },
  {
    date: "2026-11-27", dateLabel: "27/11/26 · Day 10", week: 2,
    title: "Cause of deaths: brooding mismanagement at high numbers",
    tags: ["Brooding", "Mortality"],
    points: [
      "Noticed that causes of deaths is due to brooding mismanagement when it comes to high numbers.",
      "Day 10 sheet comment: “Hatchery / Brooding Mistake (Possible Cause of Death)”.",
    ],
  },
  {
    date: "2026-11-28", dateLabel: "28/11/26 · Day 11", week: 2,
    title: "Lighting — same light time since Day 1; consider changing",
    tags: ["Lighting"],
    points: [
      "I have been using the same light time from day 1. (28/11/26)",
      "Consider different lighting hours. (undated note)",
      "The chart changes hours over the cycle: 23 hrs → 14 hrs → ‘turn off at …’ 20 hrs → 16 hrs (off 22:00) → 18 hrs (off midnight) → 20 hrs (off 02:00).",
    ],
  },
  {
    date: "2026-12-13", dateLabel: "13/12/26 · Day 26", week: 4,
    title: "Heat-stress issues, morning feeding & fights/injuries",
    tags: ["Heat stress", "Feeders", "Injuries"],
    points: [
      "Heat stress issues (also sheet, Days 25–26: “HEAT RELATED ?”, “Found Dead — Possibly Heat Stress / Fight”).",
      "Avoid leaving the feeder too empty, especially in the morning — fights.",
      "Or wake up at 04:30 to add up [feed].",
      "Many chickens sustain injuries due to either space or competition.",
    ],
  },
];

/* Ross Broiler breed standard, from the pamphlet back page in the doc.
   Source: Ross Broiler Performance Objectives 2022, as printed. */
window.ROSS_STANDARD = [
  { week: 1, weeklyMortalityPct: 1.0, cumulativeMortalityPct: 1.0, avgWeightG: 213 },
  { week: 2, weeklyMortalityPct: 0.5, cumulativeMortalityPct: 1.5, avgWeightG: 533 },
  { week: 3, weeklyMortalityPct: 0.5, cumulativeMortalityPct: 2.0, avgWeightG: 1012 },
  { week: 4, weeklyMortalityPct: 0.5, cumulativeMortalityPct: 2.5, avgWeightG: 1616 },
  { week: 5, weeklyMortalityPct: 0.5, cumulativeMortalityPct: 3.0, avgWeightG: 2296 },
  { week: 6, weeklyMortalityPct: 0.5, cumulativeMortalityPct: 3.5, avgWeightG: 2998 },
];

/* ---- Master clean sheets: 6-week programme + feed budget ----
   Planning curve basis: Ross Broiler Performance Objectives (weights/cum. mortality
   as printed in the pamphlet in the doc). cumFeedPerBirdKg = cumulative feed per chick
   PLACED to that week end (mixed-flock planning curve — confirm against the current
   Nutri/Ross tech sheet for your exact programme). Total expected bags for a batch =
   placed x cumFeedPerBirdKg / bagKg. The user selects/confirms bagKg (50 kg default). */
window.FEED_CURVE = [
  { week: 1, endDay: 7,  cumFeedPerBirdKg: 0.18, feedPhase: "Starter",        dailyIntakeEndG: "~20–25 g/bird/day by Day 7" },
  { week: 2, endDay: 14, cumFeedPerBirdKg: 0.60, feedPhase: "Starter",        dailyIntakeEndG: "~55–70 g/bird/day by Day 14" },
  { week: 3, endDay: 21, cumFeedPerBirdKg: 1.45, feedPhase: "Grower (from ~D15)", dailyIntakeEndG: "~105–125 g/bird/day by Day 21" },
  { week: 4, endDay: 28, cumFeedPerBirdKg: 2.45, feedPhase: "Grower → Finisher (~D28)", dailyIntakeEndG: "~140–160 g/bird/day by Day 28" },
  { week: 5, endDay: 35, cumFeedPerBirdKg: 3.65, feedPhase: "Finisher",       dailyIntakeEndG: "~175–190 g/bird/day by Day 35" },
  { week: 6, endDay: 42, cumFeedPerBirdKg: 4.95, feedPhase: "Finisher",       dailyIntakeEndG: "~185–200 g/bird/day by Day 42" },
];

/* Actual cumulative feed units ("#") recorded on the last batch's sheet at each week end.
   UNIT DEFINITION TO CONFIRM: if "#" = 50 kg bags these are kg = units x 50. */
window.ACTUAL_UNITS_SEED = { 1: 2, 2: 6, 3: 11, 4: 21, 5: null, 6: null };

window.MASTER_WEEKS = [
  {
    week: 1, days: "Days 1–7", title: "Brooding week — comfort, crop fill, first weigh",
    rows: [
      ["Target at week end", "Avg ~213 g (Ross std) · cumulative mortality std 1% · chicks spread evenly, quiet, eating/drinking, crops full at night"],
      ["Temperature (at chick level)", "Ross Handbook: 30 °C whole-house / 32 °C at brooder edge at placement (measure where chicks are, not brooder core), floor 28–30 °C, RH 60–70% → ~28 °C Days 4–7. Behaviour overrides: huddled/loud = cold; panting/wall-spread = hot (your “chicks cry” lesson)"],
      ["House & space", "Pre-heat 24–48 h before placement; clean/disinfect per 5-step pamphlet routine; dry litter. Cardboard ring, 1½ windows Days 1–5 → widen to 2 windows Day 5 (your proven layout)"],
      ["Feed (Nutri Starter)", "Trays on paper Day 1–3 → trough feeder at chick height. Tap feeders/drinkers to attract birds. Expected cum. intake ~0.18 kg/bird by Day 7"],
      ["Water & drinkers", "Small drinkers at ground/chick height Day 1, raised daily — your Week 1 “drinker height increase strategy”. Lukewarm, clean water always; check flow every visit"],
      ["Lighting", "Ross: 23L:1D Days 0–3, step dark up over 2–3 days to 4 hrs continuous by Day 7 (do NOT keep Day-1 hours all week — your 28/11/26 lesson). Curtain the rest. Clock: docs/feeding-schedule-timewise.md §6"],
      ["Health", "Stress Pack in water Days 1–3 (placement), then clean plain water. No vaccine this week in your programme. Record every death + comment (came dead / huddled …)"],
      ["Daily checks", "AM + PM minimum: sound/behaviour, crops, water, feeder height, litter moisture, brazier fire watch — never overpack the brazier (your 25/11/26 burned-chick lesson). Weigh a sample at Day 7"],
    ],
  },
  {
    week: 2, days: "Days 8–14", title: "Expansion & first vaccinations",
    rows: [
      ["Target at week end", "Avg ~533 g · cumulative mortality std 1.5%"],
      ["Temperature", "~28 °C → ~26 °C by Day 14 (Ross chick-level steps) as behaviour allows; fresh air without draught at chick level from Day 1 (ventilation = ascites prevention, pamphlet p.14)"],
      ["House & space", "Keep widening in steps toward 3 windows next week; spread feeders/drinkers so no corner is over-crowded. Count equipment now: feed/drinker space is competition control (your 13/12/26 injury lesson)"],
      ["Feed (Nutri Starter)", "Trough at chick height, raised with the birds. Expected cum. intake ~0.60 kg/bird by Day 14 (~55–70 g/bird/day at week end). Never leave feeders empty in the morning"],
      ["Water & drinkers", "Small drinkers raised to chick height (your “increased height” step); plan extra drinkers before you need them"],
      ["Lighting", "Build the daily dark period up this week (your chart had 14 hrs by Days 7–10 and a stated “turn off at” time) — one clean, uninterrupted rest every night"],
      ["Health", "Gumboro ~Day 10–11 and Newcastle ~Day 14 (your chart/sheet). Drinking-water vaccine routine: cool hours, enough drinkers, stop water treatment 24 h before, withdraw water 1–2 h, stabiliser/skimmed milk, birds drink within 1–2 h, tongue-score check (pamphlet p.19). Stress Pack day before/after"],
      ["Daily checks", "Morning count + mortality comment every day — your Day-10 lesson (“brooding mismanagement at high numbers”) is decided this week. Sample-weigh Day 14"],
    ],
  },
  {
    week: 3, days: "Days 15–21", title: "Grower transition — hanging feeders, big drinkers",
    rows: [
      ["Target at week end", "Avg ~1012 g · cumulative mortality std 2%"],
      ["Temperature", "~30 °C at transition (Day 15) stepping down toward ~24 °C by Day 21; increase ventilation as birds produce heat/moisture"],
      ["House & space", "3 windows in use (your 02/12/26 note). House heading for full occupation next week — no bird should be short of feeder/drinker access now"],
      ["Feed (Nutri Grower from ~Day 15)", "Change phase by AGE/day, not by which bag happens to open. Hanging feeders at chick height (your chart). Expected cum. intake ~1.45 kg/bird by Day 21"],
      ["Water & drinkers", "Big drinkers from ~Day 15, kept at chick height and rising (your chart). Water intake ≈ 1.8–2× feed weight — a drinker problem shows up as a feed problem within a day"],
      ["Lighting", "18L:6D standing dark block (Ross after Day 7; sample on 04:30 → off 22:30). One stated off-time, held and recorded"],
      ["Health", "Gumboro repeat ~Day 18, Newcastle ~Day 21 (your programme), Stress Pack around each. Newcastle “booster” only as vet/tech advises — flag the question, don't auto-add bags/feed days"],
      ["Daily checks + feed budget check", "FIRST feed-budget checkpoint: cumulative bags vs curve. Sample-weigh Day 21. If bags ≥ expected but weight <90% of std → conversion problem (heat/health/brooding damage), NOT a cue to simply pour more feed — see Diagnosis in the master sheet doc"],
    ],
  },
  {
    week: 4, days: "Days 22–28", title: "Full house — heat stress is the Week-4 risk",
    rows: [
      ["Target at week end", "Avg ~1616 g · cumulative mortality std 2.5%"],
      ["Temperature", "Step down to ~21 °C room temperature by ~Day 28 (your chart). In hot weather, ventilation/air movement matters more than the number — panting = act now"],
      ["House & space", "All space occupied (your 10/12/26 note). Watch stocking density and litter moisture as biomass peaks"],
      ["Feed (Grower → Finisher ~Day 28)", "Hanging feeders at chick height. Expected cum. intake ~2.45 kg/bird by Day 28 (~140–160 g/bird/day). Top up before bedtime AND first thing — empty morning feeders = fights/injuries (your 13/12/26 lesson)"],
      ["Water & drinkers", "Big drinkers at chick height, rising. In heat, cool clean water available early; check drinkers at midday heat"],
      ["Lighting", "18L:6D standing dark block (on 04:30 → off 22:30 sample). Protect the dark rest; cool-hours intake happens at the 04:30 + 16:00 top-ups"],
      ["Health", "Vit./“Boosting” in water after vaccine/heat stress per label (your chart’s Boosting column from Day 22). Record heat-related deaths specifically — last batch Days 25–26"],
      ["Daily checks", "04:30 morning top-up option in heat (your lesson) OR full feeders at bedtime. Sample-weigh Day 28 + full feed-budget reconciliation: bags opened vs bags curve"],
    ],
  },
  {
    week: 5, days: "Days 29–35", title: "Finisher — conversion decides profit",
    rows: [
      ["Target at week end", "Avg ~2296 g (Ross std / pamphlet) · cumulative mortality std 3% — if your market target is lighter (e.g. ~2.2 kg), plan to sell/assess here, not automatically feed to Week 6"],
      ["Temperature", "21 °C room temp / ventilation-managed. Heat spikes now cost the most: intake drops by day, birds bunch at drinkers, FCR worsens"],
      ["House & space", "Full house. Litter management + ventilation keep ammonia/dust down (ascites/respiratory protection, p.14). No new birds mixed in (multi-age risk, p.20)"],
      ["Feed (Nutri Finisher)", "Expected cum. intake ~3.65 kg/bird by Day 35 (~175–190 g/bird/day). Feeder space/height checked twice daily — competition now directly cuts uniformity"],
      ["Water & drinkers", "Big drinkers, height/flow checked AM + midday + PM in heat"],
      ["Lighting", "18L:6D standing dark block (on 04:30 → off 22:30). Last 3 days before catching: 23L:1D, then feed off 8–12 hrs before processing (incl. catching/transport)"],
      ["Health", "No routine new medication in the clean programme; vitamins/boosting only for a stated reason (post-vaccine, heat). Any mortality spike → vet/tech, record pattern"],
      ["Daily checks + decision point", "Sample-weigh Day 35. DECISION: is the flock on curve to sell at your target weight/age? Extra bags only buy weight if FCR and health say the birds can convert — calculate implied FCR in the feed budget before extending the cycle"],
    ],
  },
  {
    week: 6, days: "Days 36–42", title: "Market week — weigh, cost it, close the batch cleanly",
    rows: [
      ["Target at week end", "Avg ~2998 g Ross std at Day 42 (pamphlet) · cumulative mortality std 3.5%. Budget total for 500 placed ≈ 4.95 kg/bird ≈ 2,475 kg ≈ 50 × 50 kg bags (99 × 25 kg) — at YOUR target weight/age this scales (see Feed Budget)"],
      ["Temperature/air", "Ventilation-managed ~21 °C basis; avoid heat spikes and stale air alike"],
      ["Feed (Finisher)", "~185–200 g/bird/day at week end on the planning curve. Final-week feed is the most expensive way to buy weight if FCR has already blown out — weigh first, then decide days vs sell date with the buyer"],
      ["Water", "Unlimited clean cool water to catching; withdraw feed per buyer/processor instruction only"],
      ["Batch close-out", "Record: final birds, final avg weight (sample weigh), total bags by phase (Starter/Grower/Finisher), total mortality %, implied FCR = total feed kg ÷ live biomass kg sold approx. Clean out fully (5 steps), disinfect, rest house/farm 2–3 weeks before next batch (pamphlet p.20–21)"],
      ["Daily checks", "Twice-daily feeder/drinker/bird check to the end; handle catching-weak birds first; record shrink/market outcome against the budget"],
    ],
  },
];


/* Timewise feeding schedule (Ross-aligned, open-sided). Full version: docs/feeding-schedule-timewise.md */
window.FEEDING_TIMETABLE = [
  { band: "Placement day → Day 3 (brooding)", rows: [
    ["24 h before", "House cleaned/disinfected, litter down, stabilise chick-level temp (30 °C whole-house / 32 °C brooder edge), floor 28–30 °C, RH 60–70%; feeders flooded, drinkers flushed"],
    ["2 h before arrival", "Trays/paper loaded ~40 g/bird (20 kg for 500), 5+ trays (1/100 chicks), supplementary drinkers low & full, lights bright over brooding area"],
    ["Hour 0–2", "Place on paper, settle 1–2 hrs undisturbed with feed + water"],
    ["+2 hrs", "Crop check (~100 chicks): ≥75% soft/full. Full+hard = no water found; empty = no feed found — fix access now"],
    ["+4 / +8 / +12–16 hrs", "Top up trays/paper small & often (never empty); +8 hrs crop >80%; height = chick back; tap trays/drinkers"],
    ["+24 hrs", "Crop fill >95% target (<90% = trouble ahead). Record count, came-dead, kg feed used"],
    ["Days 2–3", "Top up every 2–3 hrs in light period. Expand ring from Day 3. Lighting 23L:1D"],
  ]},
  { band: "Days 4–7 (to main feeders)", rows: [
    ["04:30 / 07:00 / 10:00 / 13:00 / 16:00 / 18:30 / 21:30", "Top-up rounds (small, fresh, never empty); heights, water, mortality record each round"],
    ["Dark block", "Step up nightly: 2 hrs (D4) → 3 hrs (D5) → 4 hrs continuous by D6–7 (Ross)"],
    ["Day 6–7", "All birds on main feeders/drinkers; remove paper/trays as transfer completes"],
  ]},
  { band: "Days 8–42 — standing daily clock (sample: on 04:30, off 22:30)", rows: [
    ["04:30 top-up #1 ★", "Fill EVERY feeder before the dawn rush (anti-fight move — your 13/12 lesson, scheduled); tap feeders; water + dead-bird round"],
    ["05:00–05:30", "Dawn rush on full feeders — watch spread; a queue at any pan = add a feeder point there"],
    ["07:00", "Even levels? Feeder height = breast level; drinker height/flow; record"],
    ["09:30–10:30 clear-and-refill", "Ross once-daily clear-out at a CALM time only — let feeders clear, IMMEDIATELY refill evenly. Never at dawn/dusk/heat"],
    ["11:00", "Pre-heat top-up (cool-hours feeding); drinker flush/check; curtains/ventilation for heat"],
    ["11:00–16:00", "Heat rest: no stir-ups/handling. Quiet water check ~13:00–14:00 only"],
    ["16:00 top-up #2", "Fresh feed into cool evening intake window; even levels; tap feeders"],
    ["18:30", "Dusk top-up; heights; record bags opened today by phase + mortality/comments"],
    ["21:30 bedtime fill", "All feeders full before dark"],
    ["22:30–04:30", "Continuous dark block (6 hrs = 18L:6D, Ross after Day 7)"],
    ["Weekly (D7/14/21/28/35/42)", "Sample-weigh 30–50 birds at the 04:30 round; reconcile cumulative bags vs curve (budget table above)"],
  ]},
  { band: "Phase changes & catching", rows: [
    ["Starter→Grower (~D10–14*) & Grower→Finisher (~D25–28*)", "Blend over 2–3 days at morning top-up (75/25 → 50/50 → new). *Ross ages; follow Nutri programme if it differs — phase by age/weight target, not bag opening. Record bags by phase"],
    ["Last 3 days pre-catching", "23L:1D at 5–10 lux (Ross pre-processing)"],
    ["Feed withdrawal", "Feed off 8–12 hrs before processing INCLUDING catching + transport + holding — work backwards from processor time. Water until catching per processor instruction"],
  ]},
];

/* Summaries of the pamphlet pages photographed in the doc (pp.14, 19-21).
   For flock record-keeping; always follow your vet / technical service. */
window.GUIDANCE = [
  {
    id: "ascites",
    title: "Causes of Ascites (pamphlet p.14)",
    points: [
      "Ascites (“water belly”) is multi-faceted: physiology (O₂ demand), environment (altitude, temperature) and management (ventilation, disease status) interact.",
      "Chain: increased metabolic requirements → increased demand for O₂ → enlargement and partial failure of the heart → fluid leaks from the liver into the abdomen → ascites.",
      "Early sign: slight darkening of comb/wattles; later dark blue comb/wattles and laboured breathing, then death.",
      "Poor ventilation (low O₂, high ammonia/CO/CO₂), poor litter/air quality and exposure to cold/heat outside the comfort zone all increase oxygen demand — brooding temperature and ventilation management are the levers.",
    ],
  },
  {
    id: "cleaning-vaccination",
    title: "Cleaning, disinfection & vaccination (pamphlet p.19)",
    points: [
      "5 steps: 1) Dry clean — remove organic matter/manure away from site, dust and cobwebs. 2) Soap — wash/scrub roof, walls, floors. 3) Rinse with clean water. 4) Dry completely. 5) Disinfect with an approved product per manufacturer’s instructions.",
      "Good immune response needs: correct vaccine, correct storage, good administration technique, correct programme, healthy birds, no stress, no immune suppression, good nutrition.",
      "Drinking-water vaccination: plan for cool hours; enough drinkers; stop in-water treatment/disinfection 24 hrs before; withdraw water 1–2 hrs (shorter when hot); use stabiliser/skimmed milk to dechlorinate; open the vial under water; let birds drink within 1–2 hrs; do a tongue score to check uptake.",
    ],
  },
  {
    id: "multiage-housing",
    title: "Multi-age risks & housing (pamphlet pp.20–21)",
    points: [
      "Multi-age farms (different ages together, no rest period) risk: continuous infectious load (Gumboro, Newcastle, Colisepticaemia…), poorer growth/feed conversion, higher mortality, more vaccine/medication cost, variable growth and culls, hard-to-remove litter, litter beetles and rodents.",
      "Recommendation: annually clean out all litter/organic material, wash & disinfect, and rest the farm a minimum of 2–3 weeks (no broilers). On dirt floors, remove a layer of dirt and seal with lime/salt.",
      "Housing for profitability: east–west orientation, cross-air ventilation, width not more than 10 m. Poor ventilation/short houses cause poor growth and FCR, gas/dust build-up (ammonia, CO from charcoal, CO₂), respiratory problems and ascites, and bad bedding.",
    ],
  },
];
