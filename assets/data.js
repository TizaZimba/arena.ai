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
