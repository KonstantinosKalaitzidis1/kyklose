// Profile, titles and ranking for Κύκλωσε. No DOM access, so it runs in the browser and in Node.
(function (root) {
  'use strict';
  const HOME = 'https://konstantinoskalaitzidis1.github.io/kyklose/';
  const TITLES = [[0, 'Πρωτάρης'], [100, 'Παίκτης'], [300, 'Μάστορας'], [800, 'Άσος'], [2000, 'Θρύλος'], [6000, 'Αφεντικό']];
  const FACES = 6, TOP = 1e7, MOST = 50;

  // Names arrive through links, so they are cut and cleaned before use.
  const clean = s => [...String(s ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 12).join('').trim();
  const whole = (v, top) => /^\d{1,8}$/.test(v ?? '') && +v <= top ? +v : null;

  function title(score) {
    const i = TITLES.findLastIndex(([from]) => score >= from), next = TITLES[i + 1];
    return { name: TITLES[i][1], next: next && { name: next[1], left: next[0] - score } };
  }

  const link = me => HOME + '#' + new URLSearchParams({ id: me.id, n: me.name, f: me.face, s: me.score });

  function read(hash) {
    const q = new URLSearchParams(String(hash).replace(/^#/, ''));
    const id = q.get('id'), name = clean(q.get('n')), score = whole(q.get('s'), TOP), face = whole(q.get('f'), FACES - 1);
    return /^[a-z0-9]{6,12}$/.test(id ?? '') && name && score ? { id, name, score, face: face ?? 0 } : null;
  }

  // A rival keeps the best score seen; an older link never lowers it.
  function meet(rivals, r) {
    const old = rivals.find(x => x.id === r.id);
    return [{ ...r, score: Math.max(r.score, old?.score ?? 0) }, ...rivals.filter(x => x.id !== r.id)].slice(0, MOST);
  }

  const table = (me, rivals) => [{ ...me, me: true }, ...rivals].sort((a, b) => b.score - a.score || !!b.me - !!a.me);
  // The next one to pass: the lowest rival score above this one.
  const above = (score, rivals) => rivals.filter(r => r.score > score).sort((a, b) => a.score - b.score)[0] || null;

  const api = { TITLES, FACES, clean, title, link, read, meet, table, above };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PLAYERS = api;
})(typeof self !== 'undefined' ? self : this);
