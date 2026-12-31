// Spiellogik ohne DOM: Zustand, Schritte, Rivale. Läuft im Browser und in Node.
(root => {
  const COLS = 20, ROWS = 20;
  const COMBO_MS = 4500, TIME_ATTACK_MS = 90000, TIME_BONUS_MS = 3000;
  const POWER_MS = { slow: 6000, ghost: 6000, magnet: 7000 };
  const POWER_TYPES = ['slow', 'ghost', 'shrink', 'magnet'];
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

  const MODES = {
    klassik: { speed: 140, min: 60, accel: 4 },
    endlos: { speed: 150, min: 75, accel: 2, wrap: true, powers: true, poison: true, combo: true },
    zeit: { speed: 130, min: 80, accel: 2, powers: true, poison: true, combo: true },
    kampagne: { combo: true },
  };

  const key = (x, y) => x + ',' + y;
  const same = (a, b) => !!a && !!b && a.x === b.x && a.y === b.y;

  function createGame(mode, level, rng = Math.random) {
    const cfg = mode === 'kampagne' ? { ...MODES.kampagne, ...level, accel: 0, min: 0 } : MODES[mode];
    const [sx, sy, dx, dy] = cfg.start || [10, 10, 1, 0];
    const g = {
      mode, cfg, rng,
      snake: [0, 1, 2].map(i => ({ x: sx - dx * i, y: sy - dy * i })),
      dir: { x: dx, y: dy }, queue: [],
      walls: new Set(), portals: new Map(), portalPairs: [],
      movers: [], enemy: null,
      food: null, bonus: null, power: null, poison: null,
      effects: {}, score: 0, fruits: 0, combo: 0, comboLeft: 0,
      speed: cfg.speed, t: 0, ticks: 0, timeLeft: mode === 'zeit' ? TIME_ATTACK_MS : 0,
      over: false, result: null, grew: false,
    };
    for (const [x, y, w, h] of cfg.walls || [])
      for (let i = 0; i < w; i++)
        for (let j = 0; j < h; j++) g.walls.add(key(x + i, y + j));
    (cfg.portals || []).forEach(([a, b], n) => {
      const pa = { x: a[0], y: a[1] }, pb = { x: b[0], y: b[1] };
      g.portals.set(key(pa.x, pa.y), pb);
      g.portals.set(key(pb.x, pb.y), pa);
      g.portalPairs.push([pa, pb, n]);
    });
    g.movers = (cfg.movers || []).map(m => ({ ...m, pos: 0, sign: 1, px: m.x, py: m.y }));
    if (cfg.enemy) g.enemy = { body: [], home: cfg.enemy, every: cfg.enemy.every, stuck: 0 };
    spawnEnemy(g);
    g.food = freeCell(g);
    return g;
  }

  const moverCell = m => ({ x: m.x + m.dx * m.pos, y: m.y + m.dy * m.pos });
  const onMover = (g, p) => g.movers.some(m => same(moverCell(m), p));
  const onMoverPath = (g, p) => g.movers.some(m => {
    for (let i = 0; i <= m.range; i++)
      if (m.x + m.dx * i === p.x && m.y + m.dy * i === p.y) return true;
    return false;
  });
  const onSnake = (g, p) => g.snake.some(s => same(s, p));
  const onEnemy = (g, p) => !!g.enemy && g.enemy.body.some(s => same(s, p));

  // Zufälliges Feld, auf dem noch nichts liegt
  function freeCell(g) {
    const free = [];
    for (let x = 0; x < COLS; x++)
      for (let y = 0; y < ROWS; y++) {
        const p = { x, y };
        if (g.walls.has(key(x, y)) || g.portals.has(key(x, y)) || onSnake(g, p) || onEnemy(g, p) || onMover(g, p)) continue;
        if (same(g.food, p) || same(g.bonus, p) || same(g.power, p) || same(g.poison, p)) continue;
        free.push(p);
      }
    return free.length ? free[Math.floor(g.rng() * free.length)] : null;
  }

  function turn(g, x, y) {
    const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    if ((last.x === x && last.y === y) || (last.x === -x && last.y === -y)) return false;
    if (g.queue.length >= 3) return false;
    g.queue.push({ x, y });
    return true;
  }

  const stepMs = g => g.effects.slow ? g.speed * 1.6 : g.speed;

  // Nachbarfeld unter Beachtung des offenen Rands; null = außerhalb
  function next(g, p, dx, dy) {
    let x = p.x + dx, y = p.y + dy;
    if (g.cfg.wrap) { x = (x + COLS) % COLS; y = (y + ROWS) % ROWS; }
    else if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return null;
    return { x, y };
  }

  // Ein Schritt. Gibt eine Liste von Ereignissen für Ton und Effekte zurück.
  function step(g) {
    const ev = [];
    if (g.over) return ev;
    const ms = stepMs(g);
    g.t += ms; g.ticks++;

    for (const k in g.effects) if ((g.effects[k] -= ms) <= 0) delete g.effects[k];
    for (const k of ['bonus', 'power', 'poison']) if (g[k] && g.t > g[k].until) g[k] = null;
    if (g.comboLeft > 0 && (g.comboLeft -= ms) <= 0) { g.comboLeft = 0; g.combo = 0; }
    if (g.mode === 'zeit') {
      g.timeLeft -= ms;
      if (g.timeLeft <= 0) { g.timeLeft = 0; return end(g, 'time', ev); }
    }

    if (g.queue.length) g.dir = g.queue.shift();
    let head = next(g, g.snake[0], g.dir.x, g.dir.y);
    if (!head) return end(g, 'dead', ev);
    const exit = g.portals.get(key(head.x, head.y));
    if (exit) { head = { ...exit }; ev.push({ type: 'portal', at: head }); }

    const ghost = !!g.effects.ghost;
    // Das Schwanzende zieht weiter und zählt nicht
    const hitsSelf = g.snake.slice(0, -1).some(s => same(s, head));
    if (!ghost && (hitsSelf || g.walls.has(key(head.x, head.y)) || onMover(g, head) || onEnemy(g, head)))
      return end(g, 'dead', ev);

    g.snake.unshift(head);
    g.grew = false;

    if (same(head, g.food)) {
      g.grew = true;
      g.fruits++;
      if (g.cfg.combo) {
        g.combo = g.comboLeft > 0 ? Math.min(5, g.combo + 1) : 1;
        g.comboLeft = COMBO_MS;
      }
      const points = 10 * (g.combo || 1);
      g.score += points;
      g.speed = Math.max(g.cfg.min, g.speed - g.cfg.accel);
      if (g.mode === 'zeit') g.timeLeft = Math.min(TIME_ATTACK_MS, g.timeLeft + TIME_BONUS_MS);
      ev.push({ type: 'eat', at: head, points, combo: g.combo });
      g.food = null;
    } else if (same(head, g.bonus)) {
      g.grew = true;
      g.score += 50;
      g.bonus = null;
      ev.push({ type: 'bonus', at: head, points: 50 });
    } else if (same(head, g.power)) {
      const type = g.power.type;
      g.power = null;
      ev.push({ type: 'power', at: head, power: type });
    } else if (same(head, g.poison)) {
      g.poison = null;
      g.score = Math.max(0, g.score - 30);
      if (g.mode === 'kampagne') g.fruits = Math.max(0, g.fruits - 1);
      g.combo = 0; g.comboLeft = 0;
      ev.push({ type: 'poison', at: head });
    }

    if (!g.grew) g.snake.pop();
    const eaten = ev.find(e => e.type === 'power');
    if (eaten) applyPower(g, eaten.power);

    if (g.mode === 'kampagne' && g.fruits >= g.cfg.goal) return end(g, 'win', ev);

    if (g.effects.magnet) magnet(g, ev);
    moveMovers(g);
    moveEnemy(g, ev);
    spawn(g, ev);

    // Keine Frucht mehr platzierbar und auch sonst nichts zu holen: Feld voll
    if (!g.food && !g.bonus && !g.power && !g.poison && !g.movers.length && !g.enemy) return end(g, 'win', ev);
    return ev;
  }

  function end(g, result, ev) {
    g.over = true; g.result = result;
    ev.push({ type: 'end', result });
    return ev;
  }

  function applyPower(g, type) {
    if (type === 'shrink') g.snake.length = Math.max(3, g.snake.length - 4);
    else g.effects[type] = POWER_MS[type];
  }

  function spawn(g, ev) {
    if (!g.food) {
      g.food = freeCell(g);
      const ate = ev.some(e => e.type === 'eat');
      if (ate) {
        const c = !g.bonus && g.rng() < 0.2 && freeCell(g);
        if (c) g.bonus = { ...c, until: g.t + 5000 };
        const p = g.cfg.powers && !g.power && g.rng() < 0.28 && freeCell(g);
        if (p) g.power = { ...p, type: POWER_TYPES[Math.floor(g.rng() * POWER_TYPES.length)], until: g.t + 8000 };
        const q = g.cfg.poison && !g.poison && g.rng() < 0.25 && freeCell(g);
        // Gift nie direkt vor die Nase legen
        if (q && Math.abs(q.x - g.snake[0].x) + Math.abs(q.y - g.snake[0].y) > 4) g.poison = { ...q, until: g.t + 9000 };
      }
    }
  }

  // Magnet: Frucht und Stern rücken pro Schritt ein Feld näher
  function magnet(g, ev) {
    const h = g.snake[0];
    for (const k of ['food', 'bonus']) {
      const f = g[k];
      if (!f) continue;
      const dx = h.x - f.x, dy = h.y - f.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 5 || Math.abs(dx) + Math.abs(dy) <= 1) continue;
      const tries = Math.abs(dx) >= Math.abs(dy)
        ? [[Math.sign(dx), 0], [0, Math.sign(dy)]] : [[0, Math.sign(dy)], [Math.sign(dx), 0]];
      for (const [mx, my] of tries) {
        const c = { x: f.x + mx, y: f.y + my };
        if ((!mx && !my) || g.walls.has(key(c.x, c.y)) || g.portals.has(key(c.x, c.y)) || onSnake(g, c)
          || onEnemy(g, c) || onMover(g, c) || same(g.food, c) || same(g.bonus, c) || same(g.power, c) || same(g.poison, c)) continue;
        g[k] = { ...f, ...c };
        break;
      }
    }
  }

  // Wächter ziehen nie auf etwas drauf, sondern drehen dann um
  function moveMovers(g) {
    for (const m of g.movers) {
      m.px = moverCell(m).x; m.py = moverCell(m).y;
      if (g.ticks % m.every) continue;
      for (let attempt = 0; attempt < 2; attempt++) {
        const pos = m.pos + m.sign;
        const c = { x: m.x + m.dx * pos, y: m.y + m.dy * pos };
        if (pos < 0 || pos > m.range || onSnake(g, c) || onEnemy(g, c) || onMover(g, c)
          || same(g.food, c) || same(g.bonus, c) || same(g.power, c) || same(g.poison, c)) { m.sign = -m.sign; continue; }
        m.pos = pos;
        break;
      }
    }
  }

  function enemyBlocked(g, p) {
    const ahead = next(g, g.snake[0], g.dir.x, g.dir.y);
    return g.walls.has(key(p.x, p.y)) || g.portals.has(key(p.x, p.y)) || onSnake(g, p)
      || onMover(g, p) || same(p, ahead) || same(p, g.poison);
  }

  function spawnEnemy(g) {
    const e = g.enemy;
    if (!e) return;
    const h = g.snake[0];
    const start = { x: e.home.x, y: e.home.y };
    if (Math.abs(start.x - h.x) + Math.abs(start.y - h.y) < 6 || onSnake(g, start) || onMover(g, start)) return;
    // Zusammengerollt starten, der Körper fädelt sich beim Losfahren auf
    e.body = [0, 1, 2, 3, 4].map(() => ({ ...start }));
    e.stuck = 0;
  }

  // Kürzester Weg zur Frucht, gelegentlich auch ein Zufallszug
  function moveEnemy(g, ev) {
    const e = g.enemy;
    if (!e || g.ticks % e.every) return;
    if (!e.body.length) { spawnEnemy(g); return; }
    const head = e.body[0];
    const body = new Set(e.body.slice(0, -1).map(s => key(s.x, s.y)));
    const options = [];
    for (const [dx, dy] of DIRS) {
      const n = next(g, head, dx, dy);
      if (n && !body.has(key(n.x, n.y)) && !enemyBlocked(g, n)) options.push(n);
    }
    if (!options.length) {
      if (++e.stuck > 3) e.body = [];
      return;
    }
    let target = null;
    if (g.food && g.rng() > 0.2) {
      const seen = new Set([key(head.x, head.y)]);
      const queue = options.map(o => ({ p: o, first: o }));
      for (const o of options) seen.add(key(o.x, o.y));
      for (let i = 0; i < queue.length; i++) {
        const { p, first } = queue[i];
        if (same(p, g.food)) { target = first; break; }
        for (const [dx, dy] of DIRS) {
          const n = next(g, p, dx, dy);
          if (!n || seen.has(key(n.x, n.y)) || body.has(key(n.x, n.y)) || enemyBlocked(g, n)) continue;
          seen.add(key(n.x, n.y));
          queue.push({ p: n, first });
        }
      }
    }
    target = target || options[Math.floor(g.rng() * options.length)];
    e.stuck = 0;
    e.body.unshift({ ...target });
    if (same(target, g.food)) {
      g.food = null;
      ev.push({ type: 'stolen', at: target });
      if (e.body.length > 9) e.body.pop();
    } else e.body.pop();
  }

  const api = { COLS, ROWS, COMBO_MS, POWER_MS, createGame, step, turn, stepMs, moverCell, onMoverPath };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SnakeEngine = api;
})(this);
