// Review practice: what comes back, and when. No page code here.
if (typeof require !== 'undefined') var { won } = require('./logic.js'), { isRight, joinTiles } = require('./scenes.js');
const REVIEW = (() => {
  const GAP = [1, 1, 3, 7, 14, 30]; // days until a card returns, by how well it is known
  const SIZE = 10;
  const today = (d = new Date()) => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);

  // Everything learned so far: sentences already built, and questions once a place's Catch it step is done.
  function learned(P, SCENES) {
    const out = [];
    for (const k in SCENES) {
      const at = P.at[k]; let n = 0;
      for (const g of SCENES[k].grammar) for (const d of g.d) { if (n < at.g || P.rev[`${k}-d${n}`]) out.push({ id: `${k}-d${n}`, scene: k, kind: 'build', en: d[0], ans: d[1], odd: d[2], why: d[3] }); n++; }
      if (at.done.includes(2)) SCENES[k].questions.forEach((q, i) => out.push({ id: `${k}-q${i}`, scene: k, kind: 'hear', ko: q[0], en: q[1], wrong: q[2] }));
    }
    // Words from the first steps and the word packs, once played.
    if (typeof COURSE !== 'undefined') for (const [key, sets] of [['step', COURSE.steps.map(s => s.d)], ['pack', COURSE.packs.map(p => p[1])]]) sets.forEach((d, i) => d.forEach((x, j) => {
      const id = `${key}${i}-w${j}`, s = P.rev[id]; if (!s) return;
      const o = [1, 2, 3, 4, 5].map(n => d[(j + n) % d.length]).filter(y => y[1] !== x[1]), recall = P.run?.q?.[0] === id && P.run.recall !== undefined ? P.run.recall : s.b >= 2;
      out.push({ id, scene: 'cafe', word: true, kind: recall ? 'build' : 'hear', ko: x[0], en: x[1], wrong: [o[0][1], o[1][1]], ans: [x[0]], odd: o[0][0], why: key === 'step' ? x[2] : '' });
    }));
    return out;
  }
  const state = (P, id) => P.rev[id] || { b: 1, d: 0 };
  const due = (P, SCENES, day) => learned(P, SCENES).filter(c => state(P, c.id).d <= day);

  // Weakest first, then spread across places so the same scene doesn't come up in a block.
  function pick(P, SCENES, day, extra) {
    const pool = (extra ? learned(P, SCENES) : due(P, SCENES, day)).map(c => [state(P, c.id).b, Math.random(), c]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, SIZE).map(x => x[2]);
    const out = [];
    while (pool.length) {
      const last = out.at(-1)?.scene, i = pool.findIndex(c => c.scene !== last);
      out.push(pool.splice(Math.max(i, 0), 1)[0]);
    }
    return out.map(c => c.id);
  }

  function grade(P, id, ok, day) {
    const s = state(P, id);
    if (!ok) P.rev[id] = { b: 0, d: day + 1 };
    else if (s.d <= day) { const b = Math.min(s.b + 1, 5); P.rev[id] = { b, d: day + GAP[s.b] }; }
  }
  const learn = (P, id, missed, day) => { P.rev[id] ||= { b: missed ? 0 : 1, d: day + 1 }; };

  // Speech recognition writes numbers as digits and spaces words its own way.
  const plain = s => s.replace(/(\d[\d,]*)\s*원/g, (_, n) => won(+n.replace(/,/g, ''))).replace(/(\d)\s*번/g, (_, n) => '영일이삼사오육칠팔구'[n] + '번')
    .replace(/일[본반]\s*출구/g, '일번출구').replace(/[^가-힣a-z0-9]/gi, '');
  function said(text, ans) {
    const alt = [...ans], i = ans.indexOf('+하고');
    if (i > 0) [alt[i - 1], alt[i + 1]] = [alt[i + 1], alt[i - 1]];
    return [ans, alt].some(a => plain(joinTiles(a)) === plain(text));
  }
  return { today, learned, due, pick, grade, learn, said, state };
})();
if (typeof module !== 'undefined') module.exports = REVIEW;
