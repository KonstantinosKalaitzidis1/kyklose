// Rules for Κύκλωσε. No DOM access, so it runs in the browser and in Node.
// One rule: circle red dots; a black dot inside ends the run.
// Kinds: red, black, x2, x3, flip (x10 one moment, black the next), bolt (turns blacks red).
(function (root) {
  'use strict';
  const W = 1000, RADIUS = 38, INK = 1900;

  function add(game, kind) {
    const m = RADIUS + 6;
    let best = null, room = -1;
    // Best of several tries: new dots appear away from the others.
    for (let i = 0; i < 12; i++) {
      const x = m + game.random() * (W - 2 * m), y = m + game.random() * (game.height - 2 * m);
      const near = Math.min(9999, ...game.dots.map(d => Math.hypot(d.x - x, d.y - y)));
      if (near > room) { room = near; best = { x, y }; }
      if (near > 150) break;
    }
    const a = game.random() * Math.PI * 2, pace = 0.6 + game.random() * 0.8;
    game.dots.push({ ...best, dx: Math.cos(a) * pace, dy: Math.sin(a) * pace, kind, age: 0 });
  }

  function guest(game, kind) { add(game, kind); game.dots.at(-1).guest = true; }

  function newGame(height = 1500, random = Math.random) {
    const game = { height, random, dots: [], time: 0, loops: 0, score: 0, best: 0, over: false };
    const reds = Math.round(W * height / 62000);
    for (let i = 0; i < reds; i++) add(game, 'red');
    for (let i = 0; i < 3; i++) add(game, 'black');
    for (let i = 0; i < 2; i++) add(game, 'x2');
    for (let i = 0; i < api.THREES; i++) add(game, 'x3');
    return game;
  }

  // Units per second. Only the black dots really move: movement means danger.
  // They speed up a little with every loop, to a limit the eye can still follow.
  const speed = game => Math.min(api.TOP, api.BASE + game.loops * api.STEP);
  const pace = d => d.kind === 'black' ? 1 : api.CALM;

  // While a line is being drawn, black dots within reach turn and rush towards it.
  // The first two loops are free of this; then the hunt grows.
  const hunt = game => game.loops < 2 ? 0 : Math.min(api.RUSH_TOP, api.RUSH + game.loops * api.RUSH_STEP);
  const hunts = (game, d, lure) => !!lure && d.kind === 'black' && hunt(game) > 0 && Math.hypot(lure.x - d.x, lure.y - d.y) < api.REACH;

  function step(game, seconds, lure) {
    const v = speed(game) * seconds;
    game.time += seconds;
    for (const d of game.dots) {
      const rush = hunts(game, d, lure);
      if (rush) {
        const far = Math.hypot(lure.x - d.x, lure.y - d.y) || 1, own = Math.hypot(d.dx, d.dy), turn = Math.min(1, seconds * 5);
        d.dx += ((lure.x - d.x) / far * own - d.dx) * turn; d.dy += ((lure.y - d.y) / far * own - d.dy) * turn;
        const now = Math.hypot(d.dx, d.dy) || 1; d.dx *= own / now; d.dy *= own / now;
        d.x += d.dx / own * hunt(game) * seconds; d.y += d.dy / own * hunt(game) * seconds;
      }
      d.age += seconds; d.x += d.dx * v * pace(d); d.y += d.dy * v * pace(d);
      if (d.x < RADIUS) { d.x = RADIUS; d.dx = Math.abs(d.dx); }
      if (d.x > W - RADIUS) { d.x = W - RADIUS; d.dx = -Math.abs(d.dx); }
      if (d.y < RADIUS) { d.y = RADIUS; d.dy = Math.abs(d.dy); }
      if (d.y > game.height - RADIUS) { d.y = game.height - RADIUS; d.dy = -Math.abs(d.dy); }
    }
  }

  // Winding number, so a line that crosses itself still holds what it surrounds.
  function inside(path, p) {
    let winding = 0;
    for (let i = 0; i < path.length; i++) {
      const a = path[i], b = path[(i + 1) % path.length];
      const side = (b.x - a.x) * (p.y - a.y) - (p.x - a.x) * (b.y - a.y);
      if (a.y <= p.y && b.y > p.y && side > 0) winding++;
      else if (a.y > p.y && b.y <= p.y && side < 0) winding--;
    }
    return winding !== 0;
  }

  // The flip dot counts as whatever it shows at the moment the loop closes.
  const FLIP = 0.55;
  const flipIsBlack = (game, ahead = 0) => Math.floor((game.time + ahead) / FLIP) % 2 === 1;

  function look(game, path) {
    const caught = path.length < 3 ? [] : game.dots.filter(d => inside(path, d));
    const n = kind => caught.filter(d => d.kind === kind).length;
    const reds = n('red'), black = n('black') > 0 || n('flip') > 0 && flipIsBlack(game);
    const times = 2 ** n('x2') * 3 ** n('x3') * 10 ** n('flip');
    const worth = reds * reds * times; // what it was worth, black or not
    return { caught, reds, black, times, worth, bolt: n('bolt') > 0, points: black ? 0 : worth };
  }

  // Closes the loop. Returns null, at no cost, if there is no red or black inside.
  function play(game, path) {
    const r = look(game, path);
    if (game.over || !r.reds && !r.black) return null;
    if (r.black) { game.over = true; return r; }
    game.loops++; game.score += r.points; game.best = Math.max(game.best, r.reds);
    game.dots = game.dots.filter(d => !r.caught.includes(d));
    for (const d of r.caught) if (!d.guest) add(game, d.kind);
    // Dots turned by a bolt are guests: once caught they do not come back.
    if (r.bolt) for (const d of game.dots) if (d.kind === 'black') { d.kind = 'red'; d.guest = true; d.age = 0; }
    if (game.loops % api.EVERY === 0 || r.bolt) add(game, 'black');
    const none = kind => !game.dots.some(d => d.kind === kind);
    if (game.loops % api.FLIPS === 2 && none('flip')) guest(game, 'flip');
    if (game.loops % api.BOLTS === 5 && none('bolt')) guest(game, 'bolt');
    return r;
  }

  const api = { W, RADIUS, INK, BASE: 50, STEP: 5, TOP: 170, CALM: 0, EVERY: 2, RUSH: 20, RUSH_STEP: 14, RUSH_TOP: 320, REACH: 420, hunt, hunts, pace, THREES: 4, FLIPS: 4, BOLTS: 10, flipIsBlack, newGame, speed, step, look, play, inside };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LOOP = api;
})(typeof self !== 'undefined' ? self : this);
