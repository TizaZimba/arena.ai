/* Gz Farms — 500 Birds Experience tracker.
   Seed data: assets/data.js (transcribed from docs/transcription.md).
   Edits are saved in this browser (localStorage); export CSV/JSON to keep a backup. */
(function () {
  "use strict";
  var LS_KEY = "gz500-records-v1";
  var F = window.FARM;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function loadRecords() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) { /* fall through to seed */ }
    return JSON.parse(JSON.stringify(window.SEED_RECORDS));
  }
  var records = loadRecords();
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(records)); } catch (e) {}
  }
  function sorted() { return records.slice().sort(function (a, b) { return a.day - b.day; }); }
  function weekOf(day) { return Math.ceil(day / 7); }
  function fmtDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
  }
  function derived() {
    var r = sorted().filter(function (x) { return x.population != null && x.population !== ""; });
    return r;
  }

  /* ---------- stats ---------- */
  function stats() {
    var r = derived();
    var first = r[0], last = r[r.length - 1];
    var startPop = first ? Number(first.population) : 0;
    var curPop = last ? Number(last.population) : 0;
    var lost = startPop - curPop;
    var lostPct = startPop ? (lost / startPop) * 100 : 0;
    var weekly = {};
    var prevPop = null;
    r.forEach(function (x) {
      var w = weekOf(Number(x.day));
      if (!weekly[w]) weekly[w] = { week: w, start: prevPop, end: Number(x.population), endDay: Number(x.day) };
      weekly[w].end = Number(x.population);
      weekly[w].endDay = Number(x.day);
      prevPop = Number(x.population);
    });
    var weeks = Object.keys(weekly).map(function (k) { return weekly[k]; }).sort(function (a, b) { return a.week - b.week; });
    weeks.forEach(function (w, i) {
      var start = i === 0 ? startPop : weeks[i - 1].end;
      w.lost = start - w.end;
    });
    var lastWeek = weeks.length ? weeks[weeks.length - 1].week : 1;
    var std = window.ROSS_STANDARD[Math.min(lastWeek, 6) - 1] || window.ROSS_STANDARD[0];
    var vaccEvents = [];
    var prevVaccine = null;
    sorted().forEach(function (x) {
      if (x.vaccine && x.vaccine !== prevVaccine) {
        vaccEvents.push({ day: x.day, date: x.date, vaccine: x.vaccine });
      }
      if (x.vaccine) prevVaccine = x.vaccine; else if (x.vaccine === "") prevVaccine = null;
    });
    return {
      first: first, last: last, startPop: startPop, curPop: curPop,
      lost: lost, lostPct: lostPct, weeks: weeks, std: std,
      vaccEvents: vaccEvents, latestDay: last ? Number(last.day) : 0,
      latestWeek: lastWeek,
    };
  }

  /* ---------- charts (inline SVG, no dependencies) ---------- */
  function populationChart(r) {
    var data = r.filter(function (x) { return x.population != null && x.population !== ""; });
    if (data.length < 2) return '<p class="muted">Add at least two daily population counts to draw the chart.</p>';
    var W = 720, H = 230, padL = 44, padR = 14, padT = 14, padB = 30;
    var pops = data.map(function (x) { return Number(x.population); });
    var minP = Math.min.apply(null, pops), maxP = Math.max.apply(null, pops);
    var span = Math.max(4, maxP - minP);
    minP -= span * 0.25; maxP += span * 0.25;
    var days = data.map(function (x) { return Number(x.day); });
    var minD = Math.min.apply(null, days), maxD = Math.max.apply(null, days);
    function X(d) { return padL + (W - padL - padR) * ((d - minD) / Math.max(1, maxD - minD)); }
    function Y(p) { return padT + (H - padT - padB) * (1 - (p - minP) / (maxP - minP)); }
    var pts = data.map(function (x) { return X(Number(x.day)).toFixed(1) + "," + Y(Number(x.population)).toFixed(1); }).join(" ");
    var grid = "";
    for (var i = 0; i <= 4; i++) {
      var v = minP + (maxP - minP) * i / 4, y = Y(v);
      grid += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="#ddd8c4" stroke-width="1"/>' +
              '<text x="' + (padL - 6) + '" y="' + (y + 4) + '" font-size="11" fill="#66715f" text-anchor="end">' + Math.round(v) + "</text>";
    }
    var dots = data.map(function (x) {
      return '<circle cx="' + X(Number(x.day)).toFixed(1) + '" cy="' + Y(Number(x.population)).toFixed(1) +
        '" r="3.5" fill="#2e7d32"><title>Day ' + esc(x.day) + " (" + esc(fmtDate(x.date)) + "): " + esc(x.population) + " birds</title></circle>";
    }).join("");
    var weekTicks = "";
    for (var w = 1; w <= 7; w++) {
      var d = (w - 1) * 7 + 7;
      if (d >= minD && d <= maxD) {
        weekTicks += '<line x1="' + X(d) + '" y1="' + padT + '" x2="' + X(d) + '" y2="' + (H - padB) + '" stroke="#e08a00" stroke-width="1" stroke-dasharray="3 3"/>' +
          '<text x="' + X(d) + '" y="' + (H - 10) + '" font-size="11" fill="#9a5b00" text-anchor="middle">Wk ' + w + "</text>";
      }
    }
    return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Population over time">' +
      grid + weekTicks +
      '<polyline points="' + pts + '" fill="none" stroke="#2e7d32" stroke-width="2.5"/>' + dots +
      '<text x="' + padL + '" y="' + (H - 10) + '" font-size="11" fill="#66715f">Day ' + minD + "</text>" +
      '<text x="' + (W - padR) + '" y="' + (H - 10) + '" font-size="11" fill="#66715f" text-anchor="end">Day ' + maxD + "</text></svg>";
  }

  function weeklyChart(s) {
    var weeks = s.weeks;
    if (!weeks.length) return "";
    var W = 720, H = 230, padL = 36, padR = 14, padT = 16, padB = 34;
    var maxLost = 0;
    weeks.forEach(function (w) {
      var std = window.ROSS_STANDARD[Math.min(w.week, 6) - 1];
      w.expected = std ? Math.round(s.startPop * std.weeklyMortalityPct / 100) : 0;
      maxLost = Math.max(maxLost, w.lost, w.expected);
    });
    maxLost = Math.max(3, maxLost);
    function Y(v) { return padT + (H - padT - padB) * (1 - v / maxLost); }
    var slot = (W - padL - padR) / weeks.length;
    var bars = weeks.map(function (w, i) {
      var x = padL + i * slot;
      var bw = Math.min(30, slot * 0.32);
      var actualC = w.lost > w.expected ? "#b3261e" : "#2e7d32";
      return '<rect x="' + (x + slot * 0.16) + '" y="' + Y(w.lost) + '" width="' + bw + '" height="' + (Y(0) - Y(w.lost)) +
        '" fill="' + actualC + '" rx="3"><title>Week ' + w.week + ": " + w.lost + " lost</title></rect>" +
        '<text x="' + (x + slot * 0.16 + bw / 2) + '" y="' + (Y(w.lost) - 5) + '" font-size="12" font-weight="700" fill="' + actualC + '" text-anchor="middle">' + w.lost + "</text>" +
        '<rect x="' + (x + slot * 0.16 + bw + 5) + '" y="' + Y(w.expected) + '" width="' + bw + '" height="' + (Y(0) - Y(w.expected)) +
        '" fill="#b9c9a8" rx="3"><title>Week ' + w.week + ": Ross standard allows ≈" + w.expected + "</title></rect>" +
        '<text x="' + (x + slot * 0.16 + bw * 1.5 + 5) + '" y="' + (H - 12) + '" font-size="12" fill="#66715f" text-anchor="middle">Wk ' + w.week + "</text>";
    }).join("");
    return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Actual weekly losses vs Ross standard">' +
      '<line x1="' + padL + '" y1="' + Y(0) + '" x2="' + (W - padR) + '" y2="' + Y(0) + '" stroke="#1d2a1e"/>' + bars + "</svg>" +
      '<div class="legend"><span><span class="sw" style="background:#2e7d32"></span>Actual losses (≤ standard)</span>' +
      '<span><span class="sw" style="background:#b3261e"></span>Actual losses (&gt; standard)</span>' +
      '<span><span class="sw" style="background:#b9c9a8"></span>Ross standard weekly mortality (≈)</span></div>';
  }

  /* ---------- renders ---------- */
  function renderHeaderFacts() {
    document.getElementById("pill-batch").textContent = "Batch " + F.batch + " · " + F.hatchery;
    document.getElementById("pill-feed").textContent = "Feed: " + F.feedBrand + " (Starter → Grower → Finisher)";
    document.getElementById("pill-start").textContent = "Placed: " + fmtDate(F.placedDate) + " (Day 1)";
    document.getElementById("pill-pop").textContent =
      "Sheet header pop. " + F.headerPopulation + " · batch called “500” · Day 1 count " + F.day1Count;
  }

  function renderDashboard() {
    var s = stats();
    var overStd = s.lostPct > s.std.cumulativeMortalityPct + 0.01;
    document.getElementById("kpis").innerHTML =
      kpi("Current population", s.curPop || "—", "Day " + s.latestDay + " · " + fmtDate(s.last && s.last.date) + " (last recorded)") +
      kpi("Total mortality", s.lost, s.lostPct ? s.lostPct.toFixed(2) + "% of Day 1 count (" + s.startPop + ")" : "", overStd ? "warn" : "") +
      kpi("Ross std by end of Week " + Math.min(s.latestWeek, 6), s.std.cumulativeMortalityPct + "%",
          "Cumulative mortality standard · this flock " + s.lostPct.toFixed(2) + "%", overStd ? "warn" : "good") +
      kpi("Vaccination events", s.vaccEvents.length,
          s.vaccEvents.map(function (v) { return esc(v.vaccine) + " D" + v.day; }).join(", ") || "none yet") +
      kpi("Recorded up to", "Day " + s.latestDay, "Week " + s.latestWeek + " of the 7-week sheet") +
      kpi("Feed units (#)", esc(s.last && s.last.feed ? String(s.last.feed) : "—"), "last “Qty of Feed” written on the sheet");
    document.getElementById("pop-chart").innerHTML = populationChart(sorted());
    document.getElementById("weekly-chart").innerHTML = weeklyChart(s);
    var wrows = s.weeks.map(function (w) {
      var std = window.ROSS_STANDARD[Math.min(w.week, 6) - 1];
      return "<tr><td>Week " + w.week + "</td><td class='num'>" + w.endDay + "</td><td class='num'>" + w.end +
        "</td><td class='num'>" + w.lost + "</td><td class='num'>" + (std ? std.weeklyMortalityPct + "%" : "—") +
        "</td><td class='num'>" + (std ? std.cumulativeMortalityPct + "%" : "—") + "</td></tr>";
    }).join("");
    document.getElementById("weekly-table").innerHTML =
      "<table><thead><tr><th>Week</th><th class='num'>Ends day</th><th class='num'>Population</th><th class='num'>Lost that week</th>" +
      "<th class='num'>Ross weekly %</th><th class='num'>Ross cumulative %</th></tr></thead><tbody>" + wrows + "</tbody></table>";
    document.getElementById("vacc-list").innerHTML = s.vaccEvents.length
      ? "<ul>" + s.vaccEvents.map(function (v) {
          return "<li><strong>Day " + v.day + "</strong> (" + esc(fmtDate(v.date)) + ") — " + esc(v.vaccine) + "</li>";
        }).join("") + "</ul>"
      : '<p class="muted">No vaccinations recorded yet.</p>';
    document.getElementById("next-steps").innerHTML = nextStepsHtml(s);
  }
  function kpi(label, value, note, cls) {
    return '<div class="card kpi ' + (cls || "") + '"><div class="label">' + esc(label) +
      '</div><div class="value">' + value + '</div><div class="note">' + note + "</div></div>";
  }
  function nextStepsHtml(s) {
    var items = [];
    if (s.latestDay < 35) {
      items.push("Continue the daily sheet: Weeks 5–7 (Days 29–44, 16/12/26–31/12/26) are pre-printed blank — add each day's count, feed # used, vaccine/stress pack and comment in the Records tab.");
    }
    items.push("Weigh the birds weekly (the pamphlet’s NB) and fill the Weight (g) column in Records — the transcribed sheet has no weights yet, so actual vs Ross standard (213 g wk1 … 2998 g wk6) can't be compared until you add them.");
    if (s.weeks.some(function (w) { return w.lost > 3; })) {
      items.push("Week 4 lost the most birds (heat-related comments 12–13/12). Your own notes point to the fixes to test next batch: morning top-up at 04:30 so feeders never sit empty (fights/injuries), heat-stress watch, and not overpacking the brazier.");
    }
    items.push("Double-check the flagged readings and the placed-bird numbers (header 540 vs “500 birds” vs Day 1 count 509) against the paper sheet — see “Things to confirm” in docs/transcription.md.");
    return "<ul>" + items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
  }

  function renderRecords() {
    var body = "";
    var curWeek = 0;
    sorted().forEach(function (x) {
      var w = weekOf(Number(x.day));
      if (w !== curWeek) {
        curWeek = w;
        body += '<tr class="week-head"><td colspan="9">Week ' + w + " — Days " + ((w - 1) * 7 + 1) + "–" +
          Math.min(w * 7, 49) + "</td></tr>";
      }
      body += "<tr data-day='" + esc(x.day) + "'>" +
        "<td>" + esc(x.day) + "</td>" +
        editableCell("date", x.date, "date") +
        editableCell("population", x.population == null ? "" : x.population, "number") +
        editableCell("vaccine", x.vaccine, null, "e.g. Gumboro") +
        editableCell("feed", x.feed, null, "#") +
        editableCell("stress", x.stress == null ? "" : x.stress, "number") +
        editableCell("weightG", x.weightG == null ? "" : x.weightG, "number", "g") +
        editableCell("comment", x.comment, null, "Comment") +
        '<td class="no-print"><button class="icon" data-del="' + esc(x.day) + '" title="Delete this day">✕</button></td></tr>';
    });
    document.getElementById("records-body").innerHTML = body;
    document.querySelectorAll("[data-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = Number(btn.getAttribute("data-del"));
        if (!window.confirm("Delete Day " + d + " record?")) return;
        records = records.filter(function (x) { return Number(x.day) !== d; });
        save(); renderAll();
      });
    });
    document.querySelectorAll("td[data-field]").forEach(function (td) {
      var input = td.querySelector("input");
      if (!input) return;
      input.addEventListener("change", function () {
        var day = Number(td.parentNode.getAttribute("data-day"));
        var field = td.getAttribute("data-field");
        var rec = records.filter(function (x) { return Number(x.day) === day; })[0];
        if (!rec) return;
        var v = input.value.trim();
        if (field === "population" || field === "stress" || field === "weightG") {
          rec[field] = v === "" ? null : Number(v);
        } else {
          rec[field] = v;
        }
        save(); renderDashboard(); renderProgrammeHighlight();
      });
    });
  }
  function editableCell(field, value, type, placeholder) {
    return '<td data-field="' + field + '"><input type="' + (type || "text") + '" value="' + esc(value) +
      '" placeholder="' + esc(placeholder || "") + '" aria-label="' + field + '"></td>';
  }

  function segmentValue(segs, day) {
    for (var i = 0; i < segs.length; i++) {
      if (day >= segs[i][0] && day <= segs[i][1]) return segs[i][2];
    }
    return "";
  }
  function renderProgramme() {
    var s = stats();
    var rows = "";
    for (var d = 1; d <= 35; d++) {
      var rec = records.filter(function (x) { return Number(x.day) === d; })[0];
      var date = rec ? fmtDate(rec.date) : fmtDate(addDays(F.placedDate, d - 1));
      var med = segmentValue(window.PROGRAMME.medication, d);
      var isVacc = /Vaccine/.test(med);
      rows += '<tr data-prog-day="' + d + '">' +
        "<td>Day " + d + "</td><td>" + esc(date) + "</td>" +
        "<td>" + (isVacc ? "<strong>" + esc(med) + "</strong>" : esc(med)) + "</td>" +
        "<td>" + esc(segmentValue(window.PROGRAMME.feedPhase, d)) + "</td>" +
        "<td>" + esc(segmentValue(window.PROGRAMME.temperature, d)) + "</td>" +
        "<td>" + esc(segmentValue(window.PROGRAMME.feeder, d)) + "</td>" +
        "<td>" + esc(segmentValue(window.PROGRAMME.drinker, d)) + "</td>" +
        "<td>" + esc(segmentValue(window.PROGRAMME.lighting, d)) + "</td>" +
        "<td>" + esc(rec && rec.feedback || (rec ? (rec.vaccine || "") : "")) + "</td></tr>";
    }
    document.getElementById("programme-body").innerHTML = rows;
    renderProgrammeHighlight();
  }
  function renderProgrammeHighlight() {
    var s = stats();
    document.querySelectorAll("[data-prog-day]").forEach(function (tr) {
      var d = Number(tr.getAttribute("data-prog-day"));
      tr.style.background = d === s.latestDay ? "#fdeeda" : "";
    });
  }
  function addDays(iso, n) {
    var dt = new Date(iso + "T00:00:00");
    dt.setDate(dt.getDate() + n);
    return dt.toISOString().slice(0, 10);
  }

  function tagClass(t) {
    if (/heat|fire|brazier/i.test(t)) return "tag heat";
    if (/mortality|injuries/i.test(t)) return "tag risk";
    return "tag";
  }
  function renderDiary() {
    document.getElementById("diary-list").innerHTML = window.DIARY.map(function (e) {
      return '<article class="card diary-card"><div class="when">' + esc(e.dateLabel) + "</div>" +
        "<h3>" + esc(e.title) + "</h3>" +
        e.tags.map(function (t) { return '<span class="' + tagClass(t) + '">' + esc(t) + "</span>"; }).join("") +
        "<ul>" + e.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  }

  function renderStandard() {
    var s = stats();
    var rows = window.ROSS_STANDARD.map(function (std) {
      var wk = s.weeks.filter(function (w) { return w.week === std.week; })[0];
      var actualPct = null;
      if (wk && s.startPop) actualPct = ((s.startPop - wk.end) / s.startPop) * 100;
      return "<tr><td>Week " + std.week + "</td><td class='num'>" + std.weeklyMortalityPct + "%</td>" +
        "<td class='num'>" + std.cumulativeMortalityPct + "%</td><td class='num'>" + std.avgWeightG + " g</td>" +
        "<td class='num'>" + (wk ? wk.end : "—") + "</td>" +
        "<td class='num'>" + (actualPct == null ? "—" : actualPct.toFixed(2) + "%") + "</td></tr>";
    }).join("");
    document.getElementById("ross-table").innerHTML =
      "<table><thead><tr><th>Week</th><th class='num'>Weekly mortality</th><th class='num'>Cumulative mortality</th>" +
      "<th class='num'>Avg weight (standard)</th><th class='num'>This flock (birds)</th><th class='num'>Max cumulative (vs Day 1)</th></tr></thead><tbody>" + rows + "</tbody></table>";
    document.getElementById("guidance-list").innerHTML = window.GUIDANCE.map(function (g, i) {
      return '<details class="card guide" ' + (i === 0 ? "open" : "") + "><summary>" + esc(g.title) + "</summary><ul>" +
        g.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></details>";
    }).join("");
  }

  /* ---------- master sheets: 6-week programme + feed budget ---------- */
  var MS_KEY = "gz500-master-v1";
  var msState = (function () {
    var def = {
      placed: 500, bagKg: 50, target: "2998",
      actualBags: JSON.parse(JSON.stringify(window.ACTUAL_UNITS_SEED || {})),
      actualWeight: {}, eqKind: "pan", eqHave: "",
    };
    try {
      var raw = localStorage.getItem(MS_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        def.placed = p.placed || def.placed;
        def.bagKg = p.bagKg || def.bagKg;
        def.target = p.target || def.target;
        if (p.actualBags) def.actualBags = p.actualBags;
        if (p.actualWeight) def.actualWeight = p.actualWeight;
        if (p.eqKind) def.eqKind = p.eqKind;
        if (p.eqHave !== undefined) def.eqHave = p.eqHave;
      }
    } catch (e) {}
    return def;
  })();
  function saveMs() { try { localStorage.setItem(MS_KEY, JSON.stringify(msState)); } catch (e) {} }


  function rossEquipmentRows(placed) {
    function ceilDiv(a, b) { return Math.ceil(a / b); }
    return [
      ["LOCAL: Chick trays (D0–7)", "3 per 100 birds", placed * 3 / 100],
      ["LOCAL: Water fonts 4lt→10lt", "3 per 100 birds", placed * 3 / 100],
      ["LOCAL: Bell drinkers (D5+)", "3 per 100 birds", placed * 3 / 100],
      ["LOCAL: Tubular feeders (D5+)", "3 per 100 birds", placed * 3 / 100],
      ["Global cross-check: brooding trays", "1 per 100 chicks", ceilDiv(placed, 100)],
      ["Global: pan feeders finisher", "45 birds/pan", ceilDiv(placed, 45)],
      ["Global: pan feeders minimum", "80 birds/pan (young)", ceilDiv(placed, 80)],
      ["Global: tube feeders 38 cm", "70 birds/tube", ceilDiv(placed, 70)],
      ["Global: bell minimum", "8 per 1,000 (125/drkr)", ceilDiv(placed * 8, 1000)],
      ["Global: nipples → heavy", "12 → 9 birds/nipple", ceilDiv(placed, 12) + " → " + ceilDiv(placed, 9)],
    ];
  }
  function renderEquipment() {
    var el = document.getElementById("ms-equipment");
    if (!el) return;
    var placed = Number(msState.placed) || 500;
    var rows = rossEquipmentRows(placed).map(function (r) {
      return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td class='num'><strong>" + esc(r[2]) + "</strong></td></tr>";
    }).join("");
    el.innerHTML = '<div class="table-scroll" style="box-shadow:none;border:0"><table><thead><tr><th>Equipment (Ross)</th><th>Allowance</th><th class="num">For ' + placed + ' birds</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
    var out = document.getElementById("ms-eq-out");
    var kind = msState.eqKind || "pan";
    var have = msState.eqHave;
    var kSel = document.getElementById("ms-eq-kind"), hInp = document.getElementById("ms-eq-have");
    if (kSel) kSel.value = kind;
    if (hInp && document.activeElement !== hInp) hInp.value = have === "" || have == null ? "" : have;
    if (!out) return;
    if (have === "" || have == null || Number(have) <= 0) {
      out.innerHTML = '<div class="notice blue small">Enter how many you have (e.g. pans) and I\'ll mark it against Ross: below minimum / at minimum / Ross + buffer.</div>';
      return;
    }
    have = Number(have);
    var label = "", per = "", verdict = "", cls = "";
    if (kind === "pan") {
      per = (placed / have).toFixed(0); label = "birds per pan";
      if (placed / have <= 50) { verdict = "🟢 Ross + buffer — competition controlled even at finisher weights."; }
      else if (placed / have <= 80) { verdict = "🟡 At Ross minimum — fine for young birds, overcrowded pans as they pass ~2.5 kg. Add pans to reach ~45–50 birds/pan."; cls = "color:#9a5b00"; }
      else { verdict = "🔴 Below Ross minimum — expect morning fights/injuries and uneven intake. Add pans before the next batch (target " + Math.ceil(placed/45) + " pans)."; cls = "color:#b3261e"; }
    } else if (kind === "tube") {
      per = (placed / have).toFixed(0); label = "birds per tube";
      if (placed / have <= 34) { verdict = "🟢 Meets LOCAL Ross/Nutri guideline (3 tubes/100 birds ≈ 33 birds/tube)."; }
      else if (placed / have <= 70) { verdict = "🟡 Meets Aviagen global minimum (≤70/tube) but below the local 3-per-100 guideline — add tubes toward " + Math.ceil(placed/33) + " for the full local count."; cls = "color:#9a5b00"; }
      else { verdict = "🔴 Below Ross minimum (>70/tube). Target " + Math.ceil(placed/70) + " tubes minimum (local guideline " + Math.ceil(placed/33) + ")."; cls = "color:#b3261e"; }
    } else if (kind === "trough") {
      per = (have * 100 / placed).toFixed(1); label = "cm of trough edge per bird";
      if (have * 100 / placed >= 2.5) { verdict = "🟢 Meets Ross-equivalent 2.5 cm/bird (" + (placed*2.5/100).toFixed(1) + " m for this flock)."; }
      else { verdict = "🔴 Below 2.5 cm/bird — dominant birds will guard trough space. Target " + (placed*2.5/100).toFixed(1) + " m total trough edge, spread out."; cls = "color:#b3261e"; }
    } else if (kind === "bell" || kind === "font") {
      per = (placed / have).toFixed(0); label = kind === "font" ? "birds per water font" : "birds per bell drinker";
      if (placed / have <= 34) { verdict = "🟢 Meets LOCAL Ross/Nutri guideline (3 per 100 birds ≈ 33 birds/unit)."; }
      else if (placed / have <= 125) { verdict = "🟡 Meets Aviagen global minimum (≤125/bell) but below the local 3-per-100 guideline — add units toward " + Math.ceil(placed/33) + " for the full local count (hot-day buffer)."; cls = "color:#9a5b00"; }
      else { verdict = "🔴 Below Ross minimum (>125/unit). Target " + Math.ceil(placed/125) + " units minimum (local guideline " + Math.ceil(placed/33) + ")."; cls = "color:#b3261e"; }
    } else if (kind === "nipple") {
      per = (placed / have).toFixed(1); label = "birds per nipple";
      if (placed / have <= 9) { verdict = "🟢 At/below Ross heavy-bird allowance (9/nipple)."; }
      else if (placed / have <= 12) { verdict = "🟡 OK under 3 kg (12/nipple) but over allowance for heavy birds — plan +n" + "ipples or accept late-batch queues."; cls = "color:#9a5b00"; }
      else { verdict = "🔴 Below Ross minimum (>12/nipple). Target " + Math.ceil(placed/12) + " minimum, " + Math.ceil(placed/9) + " for heavy birds."; cls = "color:#b3261e"; }
    } else if (kind === "tray") {
      per = (have * 100 / placed).toFixed(0); label = "trays per 100 chicks";
      if (placed / have <= 34) { verdict = "🟢 Meets LOCAL Ross/Nutri brooding guideline (3 trays/100 chicks)."; }
      else if (placed / have <= 100) { verdict = "🟡 Meets Aviagen global minimum (1 tray/100) but below local 3/100 — chicks queue less with the full local count; crop fill is the check."; cls = "color:#9a5b00"; }
      else { verdict = "🔴 Below brooding minimum — chicks queue at trays, crop fill suffers. Target " + Math.ceil(placed/100) + " trays minimum (local " + Math.ceil(placed/33) + ") + paper cover."; cls = "color:#b3261e"; }
    }
    out.innerHTML = '<div class="notice small" style="' + cls + '"><strong>Your count: ' + per + " " + label + ".</strong> " + verdict + "</div>";
  }

  function renderMaster() {
    var budgetEl = document.getElementById("ms-budget");
    if (!budgetEl) return;
    renderEquipment();
    var placed = Number(msState.placed) || 500;
    var bagKg = Number(msState.bagKg) || 50;
    var rows = "";
    var latestActual = null;
    window.FEED_CURVE.forEach(function (fc) {
      var std = window.ROSS_STANDARD[fc.week - 1];
      var expKgBird = fc.cumFeedPerBirdKg;
      var expFlockKg = placed * expKgBird;
      var expBags = expFlockKg / bagKg;
      var actual = msState.actualBags[fc.week];
      var weight = msState.actualWeight[fc.week];
      var alive = placed * (1 - std.cumulativeMortalityPct / 100);
      var variance = (actual == null || actual === "") ? null : Number(actual) - expBags;
      var fcr = null;
      if (actual != null && actual !== "" && weight) {
        fcr = (Number(actual) * bagKg) / ((Number(weight) / 1000) * alive);
      }
      if (actual != null && actual !== "") latestActual = { week: fc.week, expBags: expBags, actual: Number(actual), variance: variance, expFlockKg: expFlockKg };
      var flag, cls;
      var overLim = Math.max(expBags * 0.10, 1.0);   // ignore <1 bag of noise in early weeks
      var underLim = Math.max(expBags * 0.15, 1.0);
      if (variance == null) { flag = "— enter bags opened"; cls = ""; }
      else if (variance > overLim && (!weight || Number(weight) < std.avgWeightG * 0.90)) {
        flag = "⚠ Overuse risk: bags ahead, weight behind"; cls = "color:#b3261e;font-weight:700";
      } else if (variance > overLim) {
        flag = "Over budget — check FCR/weight"; cls = "color:#9a5b00;font-weight:700";
      } else if (variance < -underLim && (!weight || Number(weight) < std.avgWeightG * 0.95)) {
        flag = "Behind budget — intake/weight lag?"; cls = "color:#9a5b00;font-weight:700";
      } else { flag = "On budget"; cls = "color:#2e7d32;font-weight:700"; }
      rows += "<tr>" +
        "<td>Week " + fc.week + " (Day " + fc.endDay + ")</td>" +
        "<td class='num'>" + std.avgWeightG + " g</td>" +
        "<td class='num'>" + std.cumulativeMortalityPct + "%</td>" +
        "<td class='num'>" + expKgBird.toFixed(2) + " kg</td>" +
        "<td class='num'>" + Math.round(expFlockKg).toLocaleString() + " kg</td>" +
        "<td class='num'><strong>" + expBags.toFixed(1) + "</strong></td>" +
        '<td><input type="number" min="0" step="0.5" data-ms-bags="' + fc.week + '" value="' + (actual == null ? "" : esc(actual)) + '" placeholder="bags #"></td>' +
        "<td class='num'>" + (variance == null ? "—" : (variance > 0 ? "+" : "") + variance.toFixed(1)) + "</td>" +
        '<td><input type="number" min="0" data-ms-weight="' + fc.week + '" value="' + (weight == null ? "" : esc(weight)) + '" placeholder="g (sample)"></td>' +
        "<td class='num'>" + (fcr == null ? "—" : fcr.toFixed(2)) + "</td>" +
        '<td style="' + cls + '">' + flag + "</td></tr>";
    });
    budgetEl.innerHTML =
      '<div class="table-scroll" style="box-shadow:none;border:0"><table><thead><tr>' +
      "<th>Week</th><th class='num'>Ross std weight</th><th class='num'>Std cum. mort.</th><th class='num'>Exp. cum. feed /bird</th>" +
      "<th class='num'>Exp. cum. feed (flock)</th><th class='num'>Exp. cum. bags</th><th>Actual cum. bags opened</th>" +
      "<th class='num'>Variance (bags)</th><th>Actual avg weight (sample)</th><th class='num'>Implied FCR ≈</th><th>Flag</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>";

    budgetEl.querySelectorAll("[data-ms-bags]").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var w = inp.getAttribute("data-ms-bags");
        msState.actualBags[w] = inp.value.trim() === "" ? null : Number(inp.value);
        saveMs(); renderMaster();
      });
    });
    budgetEl.querySelectorAll("[data-ms-weight]").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var w = inp.getAttribute("data-ms-weight");
        msState.actualWeight[w] = inp.value.trim() === "" ? null : Number(inp.value);
        saveMs(); renderMaster();
      });
    });

    var totalBagsTarget = (placed * 3.5 / bagKg);
    var diag = "";
    if (latestActual) {
      var pct = latestActual.expBags ? (latestActual.variance / latestActual.expBags) * 100 : 0;
      diag += "<li><strong>Latest recorded week (Week " + latestActual.week + "):</strong> actual " +
        latestActual.actual + " bags vs expected " + latestActual.expBags.toFixed(1) + " bags (" +
        (latestActual.variance > 0 ? "+" : "") + latestActual.variance.toFixed(1) + " bags, " +
        (pct > 0 ? "+" : "") + pct.toFixed(0) + "%) at a " + bagKg + " kg bag size.</li>";
    }
    diag += "<li><strong>Whole-cycle Nutri budget (local Ross/Nutri programme):</strong> Starter " +
      (placed * 0.8 / bagKg).toFixed(0) + " + Grower " + (placed * 1.2 / bagKg).toFixed(0) + " + Finisher " +
      (placed * 1.5 / bagKg).toFixed(0) + "–" + (placed * 2.0 / bagKg).toFixed(0) + " = <strong>" +
      totalBagsTarget.toFixed(0) + "–" + (placed * 4.0 / bagKg).toFixed(0) + " × " + bagKg +
      " kg bags</strong> for " + placed + " placed (500 birds @50 kg: 8 + 12 + 15 = 35 bags, high-end finisher 40). " +
      "Judge overuse BY PHASE against those phase bags — your last batch tracked 8 Starter + 12 Grower to Day 28, so check the Finisher count and target weight first.</li>";
    diag += "<li><strong>Bag-size sanity check:</strong> total <em>kilograms</em> don't change when the pack size does — only the bag count does. " +
      "Halving the bag size doubles the expected bag count. If your recorded “#” units look far below the kg curve, confirm whether “#” means a full " +
      bagKg + " kg bag before concluding anything about over/under-use.</li>";
    diag += "<li><strong>When bags run ahead but weight doesn't:</strong> the birds are eating without converting — in your last batch's own notes the suspects are " +
      "early brooding setback (his Day-10 “brooding mismanagement” note), heat stress + empty morning feeders/fights (13/12/26), feeder/drinker size &amp; height, " +
      "and phase timing. Weigh a sample weekly and check implied FCR here; if FCR blows out, fix heat/health/feeder access/tech advice — don't just add bags.</li>";
    document.getElementById("ms-diagnosis").innerHTML =
      '<div class="notice blue"><h3 style="margin-bottom:4px">Feed-budget diagnosis</h3><ul style="margin:0 0 0 18px;padding:0">' + diag + "</ul></div>";

    var ttEl = document.getElementById("ms-timetable");
    if (ttEl && window.FEEDING_TIMETABLE) {
      ttEl.innerHTML = window.FEEDING_TIMETABLE.map(function (band) {
        return "<h4 style='margin:12px 0 4px'>" + esc(band.band) + "</h4>" +
          "<table><tbody>" + band.rows.map(function (r) {
            return "<tr><th style='width:190px'>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>";
          }).join("") + "</tbody></table>";
      }).join("");
    }

    document.getElementById("ms-weeks").innerHTML = window.MASTER_WEEKS.map(function (m) {
      var std = window.ROSS_STANDARD[m.week - 1];
      var fc = window.FEED_CURVE[m.week - 1];
      var expBagsWk = (placed * fc.cumFeedPerBirdKg / bagKg).toFixed(1);
      return '<article class="card"><h3>Week ' + m.week + " · " + esc(m.days) + " — " + esc(m.title) + "</h3>" +
        '<p class="small muted">End-of-week targets: avg ' + std.avgWeightG + " g · cum. mortality " + std.cumulativeMortalityPct +
        "% · feed: " + esc(fc.feedPhase) + " · cum. intake " + fc.cumFeedPerBirdKg + " kg/bird (" +
        esc(fc.dailyIntakeEndG) + ") · expected cum. " + expBagsWk + " × " + bagKg + " kg bags for " + placed + " placed.</p>" +
        "<table><tbody>" + m.rows.map(function (r) {
          return "<tr><th style='width:170px'>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>";
        }).join("") + "</tbody></table></article>";
    }).join("");
  }
  function bindMasterInputs() {
    var placed = document.getElementById("ms-placed");
    var bag = document.getElementById("ms-bagkg");
    var tgt = document.getElementById("ms-target");
    if (placed) placed.value = msState.placed;
    if (bag) bag.value = msState.bagKg;
    if (tgt) tgt.value = msState.target;
    function upd() {
      msState.placed = Number(placed.value) || 500;
      msState.bagKg = Number(bag.value) || 50;
      msState.target = tgt.value;
      saveMs(); renderMaster();
    }
    [placed, bag, tgt].forEach(function (el) { if (el) el.addEventListener("change", upd); });
    var eqK = document.getElementById("ms-eq-kind");
    var eqH = document.getElementById("ms-eq-have");
    if (eqK) eqK.addEventListener("change", function () { msState.eqKind = eqK.value; saveMs(); renderEquipment(); });
    if (eqH) eqH.addEventListener("change", function () { msState.eqHave = eqH.value.trim() === "" ? "" : Number(eqH.value); saveMs(); renderEquipment(); });
    var pr = document.getElementById("ms-print");
    if (pr) pr.addEventListener("click", function () {
      document.querySelectorAll("section.view").forEach(function (v) { v.classList.add("print-active"); });
      window.print();
      document.querySelectorAll("section.view.print-active").forEach(function (v) { v.classList.remove("print-active"); });
    });
  }

  /* ---------- actions ---------- */
  function toCSV() {
    var head = ["Day", "Date", "Population", "Vaccine", "Qty of Feed", "Stress Pack", "Weight (g)", "Comment"];
    var lines = sorted().map(function (x) {
      return [x.day, x.date, x.population == null ? "" : x.population, x.vaccine || "", x.feed || "",
        x.stress == null ? "" : x.stress, x.weightG == null ? "" : x.weightG, x.comment || ""]
        .map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(",");
    });
    return head.join(",") + "\n" + lines.join("\n");
  }
  function download(name, content, type) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: type }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
  }
  function bindActions() {
    document.getElementById("btn-csv").addEventListener("click", function () {
      download("gz-farms-500-birds.csv", toCSV(), "text/csv;charset=utf-8");
    });
    document.getElementById("btn-json").addEventListener("click", function () {
      download("gz-farms-500-birds.json", JSON.stringify(records, null, 2), "application/json");
    });
    document.getElementById("btn-reset").addEventListener("click", function () {
      if (!window.confirm("Restore the transcribed Days 1–28 records? Your edits in this browser will be replaced.")) return;
      records = JSON.parse(JSON.stringify(window.SEED_RECORDS));
      save(); renderAll();
    });
    document.getElementById("btn-print").addEventListener("click", function () {
      document.querySelectorAll("section.view").forEach(function (v) { v.classList.add("print-active"); });
      window.print();
      document.querySelectorAll("section.view.print-active").forEach(function (v) { v.classList.remove("print-active"); });
    });
    document.getElementById("add-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = ev.target;
      var day = Number(f.day.value);
      if (!day) return;
      if (records.some(function (x) { return Number(x.day) === day; })) {
        window.alert("Day " + day + " already exists — edit it directly in the table below instead.");
        return;
      }
      var date = f.date.value || addDays(F.placedDate, day - 1);
      records.push({
        day: day, date: date,
        population: f.population.value === "" ? null : Number(f.population.value),
        vaccine: f.vaccine.value.trim(), feed: f.feed.value.trim(),
        stress: f.stress.value === "" ? null : Number(f.stress.value),
        weightG: f.weightG.value === "" ? null : Number(f.weightG.value),
        comment: f.comment.value.trim(),
      });
      save(); f.reset(); renderAll();
    });
  }

  /* ---------- tabs ---------- */
  function bindTabs() {
    var btns = document.querySelectorAll("nav.tabs button[data-view]");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        document.querySelectorAll("section.view").forEach(function (v) {
          v.classList.toggle("active", v.id === "view-" + btn.getAttribute("data-view"));
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderAll() {
    renderDashboard(); renderRecords(); renderProgramme(); renderStandard(); renderMaster();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeaderFacts();
    renderDiary();
    bindTabs(); bindActions(); bindMasterInputs();
    renderAll();
  });
})();
