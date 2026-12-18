// Profile, titles and ranking for Κύκλωσε. No DOM access, so it runs in the browser and in Node.
(function (root) {
  'use strict';
  const HOME = 'https://konstantinoskalaitzidis1.github.io/kyklose/';
  const TITLES = [[0, 'Πρωτάρης'], [100, 'Παίκτης'], [300, 'Μάστορας'], [800, 'Άσος'], [2000, 'Θρύλος'], [6000, 'Αφεντικό']];
  const FACES = 6, TOP = 1e7, MOST = 50, SHARED = 15;

  // Names arrive through links, so they are cut and cleaned before use.
  const clean = s => [...String(s ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 12).join('').trim();
  const whole = (v, top) => /^\d{1,8}$/.test(v ?? '') && +v <= top ? +v : null;

  function title(score) {
    const i = TITLES.findLastIndex(([from]) => score >= from), next = TITLES[i + 1];
    return { i, name: TITLES[i][1], next: next && { name: next[1], left: next[0] - score } };
  }

  // The link carries the sender first and then the best of the others they know,
  // so one link in a group chat brings the whole table along.
  const link = (me, rivals = [], query = '') => {
    const q = new URLSearchParams({ id: me.id, n: me.name, f: me.face, s: me.score });
    for (const r of [...rivals].sort((a, b) => b.score - a.score).slice(0, SHARED)) q.append('r', [r.id, r.face, r.score, r.name].join('.'));
    return HOME + query + '#' + q;
  };

  function player(id, n, f, s) {
    const name = clean(n), score = whole(s, TOP);
    return /^[a-z0-9]{6,12}$/.test(id ?? '') && name && score ? { id, name, score, face: whole(f, FACES - 1) ?? 0 } : null;
  }

  // Everyone in a link, sender first; empty if the link is not a challenge.
  function read(hash) {
    const q = new URLSearchParams(String(hash).replace(/^#/, ''));
    const first = player(q.get('id'), q.get('n'), q.get('f'), q.get('s'));
    if (!first) return [];
    const rest = q.getAll('r').slice(0, SHARED).map(t => { const [id, f, s, ...n] = t.split('.'); return player(id, n.join('.'), f, s); });
    return [first, ...rest.filter(Boolean)];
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
