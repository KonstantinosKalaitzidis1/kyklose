// Corporate editions of Κύκλωσε: texts, colours and campaign details.
// Nothing here touches the rules in engine.js. No DOM access, so it runs in Node too.
(function (root) {
  'use strict';
  const INK = '#1b1916', HEX = /^#[0-9a-f]{6}$/i;

  const TEXT = {
    el: {
      locale: 'el-GR', name: 'Κύκλωσε', rule: ['Κύκλωσε κόκκινες.', 'Μαύρη μέσα = τέλος.'], smiles: ['Κύκλωσε τα χαμόγελα.', 'Μαύρη μέσα = τέλος.'],
      go: 'Πάμε', again: 'Πάμε ξανά', dare: 'Προκάλεσε φίλο', sound: 'Ήχος', view: 'Μπάλες για κύκλωμα και κινούμενες μαύρες', shut: 'Κλείσιμο',
      board: 'Κατάταξη', yourName: 'Το όνομά σου', example: 'π.χ. Νίκος', yourBall: 'Η μπάλα σου', ball: 'Μπάλα', you: 'Εσύ', make: 'Φτιάξε τον παίκτη σου',
      bolt: 'ΚΕΡΑΥΝΟΣ!', crazy: 'ΤΡΕΛΟ ', hunt: 'Οι μαύρες σε κυνηγάνε! Κλείσε γρήγορα.', flip: 'Κλείσε όταν δείχνει ×10, όχι μαύρη!',
      boltTip: 'Ο κεραυνός κάνει τις μαύρες κόκκινες!', boltSmiles: 'Ο κεραυνός κάνει τις μαύρες χαμόγελα!',
      black: 'Έπιασες μαύρη!', turned: 'Το ×10 έγινε μαύρη!', worth: n => ` Ο κύκλος άξιζε ${n}.`,
      fresh: n => `Νέο ρεκόρ! Πριν ${n}.`, first: 'Το πρώτο σου ρεκόρ.', record: n => `Ρεκόρ: ${n}`,
      nth: n => n + 'ος', next: (n, who, s) => `Είσαι ${n}ος. Επόμενος: ${who} ${s}`, passed: 'Πέρασες: ', small: (t, s) => `${t} · ρεκόρ ${s}`, place: (n, all) => ` · θέση ${n}/${all}`,
      at: n => 'Κατάταξη. Είσαι στη θέση ' + n, free: ['Ελεύθερη', 'θέση'], level: (t, left, up) => up ? `${t}. Ακόμα ${left} για «${up}».` : `${t}. Δεν υπάρχει πιο πάνω.`,
      drop: 'Βγάλε από τη λίστα: ', playFirst: 'Παίξε έναν γύρο για να μπεις στην κατάταξη.', invite: 'Στείλε την πρόκληση στην παρέα. Όποιος στέλνει τη δική του φέρνει μαζί και όλη την κατάταξή του.',
      nameFirst: 'Βάλε πρώτα το όνομά σου, για να ξέρουν ποιος τους προκαλεί.', share: (s, game) => `Έκανα ${s} στο ${game}. Πέρασέ με αν μπορείς!`,
      copied: 'Αντιγράφηκε. Κάν’ το επικόλληση σε όποιον θες.', notCopied: 'Δεν έγινε αντιγραφή. Άνοιξε το παιχνίδι στον browser του κινητού.', beat: (who, s) => `${who}: ${s} πόντοι. Μπορείς παραπάνω;`,
      titles: null, prize: 'Δώρο: ', dates: (a, b) => `${a} έως ${b}`, from: a => `Από ${a}`, until: b => `Έως ${b}`, soon: 'Ξεκινά σύντομα', over: 'Η πρόκληση έληξε',
      terms: 'Όροι συμμετοχής', contact: 'Επικοινωνία', visit: n => `Δες το site: ${n}`, demo: 'Επίδειξη: τα σκορ δεν επαληθεύονται και δεν δίνονται δώρα.',
    },
    en: {
      locale: 'en-GB', name: 'Kyklose', rule: ['Circle the reds.', 'Black inside = game over.'], smiles: ['Circle the smiles.', 'Black inside = game over.'],
      go: 'Play', again: 'Play again', dare: 'Challenge a friend', sound: 'Sound', view: 'Balls to circle and moving black balls', shut: 'Close',
      board: 'Ranking', yourName: 'Your name', example: 'e.g. Nick', yourBall: 'Your ball', ball: 'Ball', you: 'You', make: 'Create your player',
      bolt: 'LIGHTNING!', crazy: 'CRAZY ', hunt: 'The black balls chase you! Close fast.', flip: 'Close while it shows ×10, not black!',
      boltTip: 'Lightning turns black balls red!', boltSmiles: 'Lightning turns black balls into smiles!',
      black: 'You caught a black!', turned: 'The ×10 turned black!', worth: n => ` The loop was worth ${n}.`,
      fresh: n => `New best! Was ${n}.`, first: 'Your first best score.', record: n => `Best: ${n}`,
      nth: n => n + (['', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th'), next: (n, who, s) => `You are ${TEXT.en.nth(n)}. Next: ${who} ${s}`, passed: 'Passed: ', small: (t, s) => `${t} · best ${s}`, place: (n, all) => ` · place ${n}/${all}`,
      at: n => 'Ranking. Your place: ' + n, free: ['Open', 'place'], level: (t, left, up) => up ? `${t}. ${left} more for “${up}”.` : `${t}. Nothing higher.`,
      drop: 'Remove from the list: ', playFirst: 'Play one round to enter the ranking.', invite: 'Send the challenge to your group. Each link also brings the sender’s whole ranking.',
      nameFirst: 'Add your name first, so they know who is challenging them.', share: (s, game) => `I scored ${s} in ${game}. Beat me if you can!`,
      copied: 'Copied. Paste it to anyone you like.', notCopied: 'Could not copy. Open the game in your phone’s browser.', beat: (who, s) => `${who}: ${s} points. Can you beat that?`,
      titles: ['Beginner', 'Player', 'Master', 'Ace', 'Legend', 'Boss'], prize: 'Prize: ', dates: (a, b) => `${a} to ${b}`, from: a => `From ${a}`, until: b => `Until ${b}`, soon: 'Starting soon', over: 'This challenge has ended',
      terms: 'Terms', contact: 'Contact', visit: n => `Visit ${n}`, demo: 'Demo: scores are not verified and no prizes are awarded.',
    },
  };

  // Colour guard. A client colour keeps its hue, but is lightened or darkened until the
  // board reads as clearly as the original one. The black balls can never be recoloured.
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (c, to, k) => '#' + rgb(c).map((v, i) => Math.round(v + (rgb(to)[i] - v) * k).toString(16).padStart(2, '0')).join('');
  const light = c => { const [r, g, b] = rgb(c).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const onto = c => contrast(c, '#ffffff') >= 4.5 || contrast(c, '#ffffff') >= contrast(c, INK) ? '#ffffff' : INK;
  function within(c, low, high) {
    const L = light(c);
    if (L >= low && L <= high) return c.toLowerCase();
    const to = L < low ? '#ffffff' : '#000000';
    for (let k = .01; k < 1; k += .01) { const d = mix(c, to, k), l = light(d); if (L < low ? l >= low : l <= high) return d; }
    return c;
  }
  const colour = (v, or) => HEX.test(v ?? '') ? v : or;

  function palette(raw = {}) {
    const bg = within(colour(raw.background, '#ffce3a'), .3, .68);
    const top = Math.min(.3, (light(bg) + .05) / 2.5 - .05), ball = (v, or) => within(colour(v, or), .065, top);
    const main = colour(raw.primary, '#dc2a20'), frame = colour(raw.secondary, '#f3ae00');
    return { bg, main, onMain: onto(main), frame, onFrame: onto(frame), ray: mix(bg, '#ffffff', .17), wash: bg + 'd9', veil: bg + 'f0',
      balls: { red: ball(raw.target, '#dc2a20'), x2: ball(raw.x2, '#1769e0'), x3: ball(raw.x3, '#8a1fb5'), flip: ball(raw.x10, '#0b8f86') } };
  }

  // How strongly a background image may show: as much as possible while practically every
  // pixel stays clearly lighter than the balls and darker than the white line.
  function strength(k, pixels) {
    const low = Math.max(.3, ...Object.values(k.balls).map(b => (light(b) + .05) * 2 - .05));
    for (let s = .6; s > .15; s -= .05) {
      const bad = pixels.filter(p => { const l = light(mix(k.bg, p, s)); return l < low || l > .74; }).length;
      if (bad <= pixels.length * .01) return +s.toFixed(2);
    }
    return .15;
  }

  // ?brand=name &embed=true &lang=en
  function read(search) {
    const q = new URLSearchParams(search), id = q.get('brand') ?? '', lang = q.get('lang');
    return { id: /^[a-z0-9][a-z0-9-]{0,31}$/.test(id) ? id : '', embed: q.get('embed') === 'true', lang: Object.hasOwn(TEXT, lang ?? '') ? lang : '' };
  }

  // Files must sit in the edition's own folder; links must be https (or mailto for contact).
  const file = (v, base) => /^[\w-][\w.-]*\.(svg|png|jpe?g|webp)$/i.test(v ?? '') ? base + v : '';
  function url(v, mail) {
    try { const u = new URL(v); return u.protocol === 'https:' || mail && u.protocol === 'mailto:' ? u.href : ''; } catch { return ''; }
  }
  const day = v => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v ?? ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };

  // Any text may be a plain string, or { "el": "…", "en": "…" }.
  function tidy(raw, id, wanted) {
    const lang = wanted || (Object.hasOwn(TEXT, raw.lang ?? '') ? raw.lang : 'el'), base = `brands/${id}/`;
    const say = (v, most) => { if (v && typeof v === 'object') v = v[lang] ?? v.el ?? v.en; return typeof v === 'string' ? [...v.trim()].slice(0, most).join('') : ''; };
    const c = raw.challenge;
    return { id, lang, name: say(raw.name, 40) || id, title: say(raw.title, 40), logo: file(raw.logo, base), image: file(raw.backgroundImage, base), art: Object.fromEntries(['target', 'x2', 'x3', 'x10'].map(n => [n, [raw.art?.[n] ?? []].flat().slice(0, 8).map(v => file(v, base)).filter(Boolean)])), colours: palette(raw.colors), ownBalls: HEX.test(raw.colors?.target ?? ''),
      message: say(raw.message, 160), website: url(raw.website),
      challenge: c && typeof c === 'object' ? { title: say(c.title, 60), description: say(c.description, 200), prize: say(c.prize, 120), start: day(c.start), end: day(c.end), weekly: c.weekly === true, terms: url(c.terms), contact: url(c.contact, true) } : null };
  }

  // Dates by the visitor's clock; the end day is included. "weekly" shows the current Monday to Sunday.
  function period(c, now = new Date()) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let { start, end } = c;
    const state = start && today < start ? 'soon' : end && today > end ? 'over' : 'live';
    if (c.weekly && state === 'live') {
      const d = (today.getDay() + 6) % 7, mon = new Date(today.getFullYear(), today.getMonth(), today.getDate() - d), sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
      start = start && start > mon ? start : mon; end = end && end < sun ? end : sun;
    }
    return { state, start, end };
  }
  function when(c, lang, now) {
    const t = TEXT[lang], p = period(c, now), show = d => d.toLocaleDateString(t.locale, { day: 'numeric', month: 'long' });
    if (p.state === 'over') return t.over;
    const span = p.start && p.end ? t.dates(show(p.start), show(p.end)) : p.start ? t.from(show(p.start)) : p.end ? t.until(show(p.end)) : '';
    return p.state === 'soon' ? [t.soon, span].filter(Boolean).join(': ') : span;
  }

  // Returns null if the edition is missing or broken: the public game opens instead.
  async function load(id, lang) {
    try {
      const r = await fetch(`brands/${id}/config.json`, { cache: 'no-cache' });
      if (!r.ok) throw Error('HTTP ' + r.status);
      return tidy(await r.json(), id, lang);
    } catch (e) { console.warn(`Brand "${id}" could not be loaded; showing the default edition.`, e.message); return null; }
  }

  // Height that suits a frame of this width: the shape of a phone, never wider than the board.
  const height = width => Math.round(Math.max(560, Math.min(width, 480) * 1.5 + 84));

  const api = { TEXT, read, tidy, palette, strength, period, when, load, height, contrast, light };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BRAND = api;
})(typeof self !== 'undefined' ? self : this);
