/* ============================================================
   compareUtils.js — pure scoring & winner logic for CompareStay
   Zero dependencies, zero DOM. Easy to unit test.
   ============================================================ */

/* Min-max normalisation: maps raw values to a 0–10 score.
   higherIsBetter = true  → bigger raw value = higher score (rating, amenities count)
   higherIsBetter = false → smaller raw value = higher score (price, distance)
   Returns a scorer function (v => score 0–10) or null if no usable data. */
function makeScorer(values, higherIsBetter) {
  const nums = values.filter((v) => v != null && Number.isFinite(v));
  if (nums.length === 0) return null;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const span = max - min;
  return (v) => {
    if (v == null || !Number.isFinite(v)) return null;
    if (span === 0) return 10; // all equal → tie at max
    const t = higherIsBetter ? (v - min) / span : (max - v) / span;
    return Math.round(t * 100) / 10; // one decimal
  };
}

/* Extract comparable fields from a raw PG object (km must already be computed). */
function extractPG(pg) {
  return {
    id: pg.id,
    name: pg.n,
    price: pg.p,                      // monthly rent (base 3-share)
    distance: pg.km != null ? pg.km : null, // km from college
    rating: pg.r,
    amenities: pg.am && pg.am.length ? pg.am.length : null,
    gender: pg.g,
    food: pg.f,
    deposit: pg.dep && pg.dep.total != null ? pg.dep.total : null,
    photo: pg.pics && pg.pics.length ? pg.pics[0] : null,
    initials: pg.n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
  };
}

/* Category winners (Cheapest, Closest, Best rated, Most amenities).
   Returns { price: [names], distance: [names], rating: [names], amenities: [names] }
   Handles ties (multiple names) and missing data (empty arrays). */
function categoryWinners(pgs) {
  const fields = [
    { key: 'price', higher: false },
    { key: 'distance', higher: false },
    { key: 'rating', higher: true },
    { key: 'amenities', higher: true },
  ];
  const out = {};
  for (const f of fields) {
    const vals = pgs.map((pg) => pg[f.key]);
    const score = makeScorer(vals, f.higher);
    if (!score) { out[f.key] = []; continue; }
    const scores = pgs.map((pg) => score(pg[f.key]));
    const best = Math.max(...scores.filter((s) => s != null));
    out[f.key] = pgs.filter((pg, i) => scores[i] != null && scores[i] === best).map((p) => p.name);
  }
  return out;
}

/* Best match for a given priority.
   priority: 'budget' | 'distance' | 'comfort' | 'food'
   Returns array sorted by total score desc: [{id, name, total, breakdown}]
   Formula: weighted sum of min-max normalised metric scores (0–10 each).
   Weights sum to 1; total is divided by sum of used weights so missing data
   doesn't penalise a PG. */
function bestMatch(pgs, priority = 'budget') {
  const weights = {
    budget:    { price: 0.50, distance: 0.20, rating: 0.20, amenities: 0.10 },
    distance:  { price: 0.10, distance: 0.50, rating: 0.20, amenities: 0.20 },
    comfort:   { price: 0.20, distance: 0.20, rating: 0.20, amenities: 0.40 },
    food:      { price: 0.20, distance: 0.10, rating: 0.30, amenities: 0.40 },
  };
  const w = weights[priority] || weights.budget;
  const fields = ['price', 'distance', 'rating', 'amenities'];
  const scorers = {};
  for (const f of fields) {
    scorers[f] = makeScorer(pgs.map((pg) => pg[f]), f !== 'price' && f !== 'distance');
  }
  const results = pgs.map((pg) => {
    let total = 0, used = 0;
    const breakdown = {};
    for (const f of fields) {
      const s = scorers[f] ? scorers[f](pg[f]) : null;
      breakdown[f] = s;
      if (s != null) { total += s * w[f]; used += w[f]; }
    }
    return { id: pg.id, name: pg.name, total: used ? total / used : 0, breakdown };
  });
  results.sort((a, b) => b.total - a.total);
  return results;
}

/* Per-metric scores (0–10) for the Scores view.
   Returns [{id, name, breakdown: {price, distance, rating, amenities}}] */
function metricScores(pgs) {
  const fields = [
    { key: 'price', higher: false },
    { key: 'distance', higher: false },
    { key: 'rating', higher: true },
    { key: 'amenities', higher: true },
  ];
  const scorers = {};
  for (const f of fields) {
    scorers[f.key] = makeScorer(pgs.map((pg) => pg[f.key]), f.higher);
  }
  return pgs.map((pg) => {
    const breakdown = {};
    for (const f of fields) {
      breakdown[f.key] = scorers[f.key] ? scorers[f.key](pg[f.key]) : null;
    }
    return { id: pg.id, name: pg.name, breakdown };
  });
}

/* Weighted total with user metric importance (0–10 each).
   Returns [{id, name, total, breakdown}] sorted by total desc. */
function weightedTotal(pgs, importance) {
  const scored = metricScores(pgs);
  return scored.map((pg) => {
    let total = 0, used = 0;
    for (const m of ['price', 'distance', 'rating', 'amenities']) {
      const s = pg.breakdown[m];
      if (s != null) {
        total += s * importance[m];
        used += importance[m];
      }
    }
    return { id: pg.id, name: pg.name, total: used ? total / used : 0, breakdown: pg.breakdown };
  });
}

// Expose globally (app uses classic scripts, not ES modules)
window.compareUtils = {
  extractPG,
  categoryWinners,
  bestMatch,
  metricScores,
  weightedTotal,
  makeScorer,
};
