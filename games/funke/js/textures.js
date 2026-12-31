// Funke – alle Grafiken werden hier auf Canvas gezeichnet, es gibt keine Bilddateien.

(() => {
  'use strict';
  const F = window.Funke = window.Funke || {};
  const TAU = Math.PI * 2;

  // Kleiner, reproduzierbarer Zufallsgenerator, damit die Grafik immer gleich aussieht
  function rng(seed) {
    return () => {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  F.rng = rng;

  function canvasTex(scene, key, w, h, draw) {
    if (scene.textures.exists(key)) scene.textures.remove(key);
    const tex = scene.textures.createCanvas(key, w, h);
    draw(tex.context, w, h, tex);
    tex.refresh();
    return tex;
  }

  // Legt Frames 0..n-1 nebeneinander in einer Textur an
  function sheet(scene, key, fw, fh, n, drawFrame) {
    return canvasTex(scene, key, fw * n, fh, (ctx, w, h, tex) => {
      for (let i = 0; i < n; i++) {
        ctx.save();
        ctx.translate(i * fw, 0);
        ctx.beginPath(); ctx.rect(0, 0, fw, fh); ctx.clip();
        drawFrame(ctx, i, fw, fh);
        ctx.restore();
        tex.add(i, 0, i * fw, 0, fw, fh);
      }
    });
  }

  function ellipse(ctx, x, y, rx, ry, rot = 0) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  }
  function radial(ctx, x, y, r, stops) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    return g;
  }
  function glowDot(ctx, x, y, r, color) {
    ctx.fillStyle = radial(ctx, x, y, r, [[0, color], [1, 'rgba(0,0,0,0)']]);
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // ---------------------------------------------------------------- Funke
  // Frame 40×40, Blick nach rechts, Füße bei y = 38.
  // 0–1 stehen, 2–5 laufen, 6–7 fliegen
  function drawFunke(ctx, f) {
    const bob = [0, 1, 0, -1, 0, -1, -1, 0][f];
    const legPhase = f >= 2 && f <= 5 ? f - 2 : -1;
    const wing = f >= 6 ? (f === 6 ? 'up' : 'down') : 'fold';

    function wingShape(alpha, dx) {
      ctx.save();
      ctx.fillStyle = `rgba(200, 232, 255, ${alpha})`;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 1;
      if (wing === 'fold') ellipse(ctx, 18 + dx, 17 + bob, 9, 3.4, -0.18);
      else if (wing === 'up') ellipse(ctx, 15 + dx, 10 + bob, 10, 4.2, -1.05);
      else ellipse(ctx, 13 + dx, 17 + bob, 11, 4.2, -0.25);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    wingShape(0.28, 3);

    // Beine
    ctx.strokeStyle = '#1a1433'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    [16, 21, 26].forEach((x, i) => {
      let off = 0;
      if (legPhase >= 0) off = [3, 0, -3, 0][(legPhase + i * 2) % 4] * (i % 2 ? -1 : 1);
      if (wing !== 'fold') off = -2 - i;
      ctx.beginPath();
      ctx.moveTo(x, 27 + bob);
      ctx.quadraticCurveTo(x + off * 0.4, 33 + bob, x + off, wing !== 'fold' ? 34 : 37.5);
      ctx.stroke();
    });

    // Leuchtender Hinterleib
    ctx.save();
    ctx.translate(12, 25 + bob); ctx.rotate(-0.25);
    ellipse(ctx, 0, 0, 9.5, 7.5);
    ctx.fillStyle = radial(ctx, -1, 0, 10, [[0, '#ffffe8'], [0.45, '#f1ff7a'], [1, '#8fd44a']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90, 140, 40, 0.45)'; ctx.lineWidth = 1;
    [-3, 2].forEach(x => { ctx.beginPath(); ctx.ellipse(x, 0, 2.5, 6.5, 0, -1.2, 1.2); ctx.stroke(); });
    ctx.restore();

    // Panzer
    ellipse(ctx, 22, 22 + bob, 9, 7);
    ctx.fillStyle = radial(ctx, 20, 18 + bob, 11, [[0, '#5a4c9c'], [1, '#231a46']]);
    ctx.fill();
    ellipse(ctx, 20, 18.5 + bob, 5, 2, -0.2);
    ctx.fillStyle = 'rgba(160, 150, 230, 0.45)'; ctx.fill();

    // Kopf
    ctx.beginPath(); ctx.arc(30, 22 + bob, 6.5, 0, TAU);
    ctx.fillStyle = '#2a2150'; ctx.fill();
    // Fühler
    ctx.strokeStyle = '#2a2150'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(30, 16.5 + bob); ctx.quadraticCurveTo(31, 11, 35, 8 + bob); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, 16.5 + bob); ctx.quadraticCurveTo(27, 11, 28.5, 7 + bob); ctx.stroke();
    glowDot(ctx, 35, 8 + bob, 4, 'rgba(240, 255, 140, 0.9)');
    glowDot(ctx, 28.5, 7 + bob, 4, 'rgba(240, 255, 140, 0.9)');
    // Auge
    ellipse(ctx, 32, 21 + bob, 3.4, 3.8); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(33, 21.6 + bob, 2, 0, TAU); ctx.fillStyle = '#120c26'; ctx.fill();
    ctx.beginPath(); ctx.arc(33.8, 20.6 + bob, 0.8, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
    // Bäckchen
    ellipse(ctx, 30.5, 25.5 + bob, 1.8, 1.1); ctx.fillStyle = 'rgba(255, 140, 190, 0.55)'; ctx.fill();

    wingShape(0.45, 0);
  }

  // --------------------------------------------------------- Schattenmotte
  function drawMoth(ctx, f) {
    const up = f === 0;
    const cx = 26, cy = 22;
    // Flügel
    const wingPath = (side) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(side, 1);
      ctx.beginPath();
      if (up) {
        ctx.moveTo(2, -2);
        ctx.bezierCurveTo(10, -22, 26, -20, 24, -8);
        ctx.bezierCurveTo(22, 0, 12, 2, 3, 4);
        ctx.bezierCurveTo(14, 6, 18, 14, 10, 15);
        ctx.bezierCurveTo(6, 15, 3, 10, 2, 6);
      } else {
        ctx.moveTo(2, -1);
        ctx.bezierCurveTo(14, -10, 26, -4, 24, 4);
        ctx.bezierCurveTo(22, 10, 12, 8, 3, 5);
        ctx.bezierCurveTo(12, 12, 14, 18, 8, 18);
        ctx.bezierCurveTo(5, 18, 3, 12, 2, 7);
      }
      ctx.closePath();
      ctx.fillStyle = radial(ctx, 8, 0, 26, [[0, '#6a5690'], [1, '#2a2042']]);
      ctx.fill();
      ctx.strokeStyle = 'rgba(170, 140, 220, 0.5)'; ctx.lineWidth = 1; ctx.stroke();
      // Augenfleck
      const ey = up ? -9 : 1;
      ctx.beginPath(); ctx.arc(15, ey, 4, 0, TAU); ctx.fillStyle = '#3a2d58'; ctx.fill();
      ctx.beginPath(); ctx.arc(15, ey, 4, 0, TAU); ctx.strokeStyle = 'rgba(200, 170, 255, 0.55)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(15, ey, 1.6, 0, TAU); ctx.fillStyle = 'rgba(255, 120, 170, 0.8)'; ctx.fill();
      ctx.restore();
    };
    wingPath(-1); wingPath(1);
    // Körper
    ellipse(ctx, cx, cy + 2, 5, 10);
    ctx.fillStyle = radial(ctx, cx - 1, cy - 2, 11, [[0, '#6b5a80'], [1, '#2e2340']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(30, 20, 45, 0.6)'; ctx.lineWidth = 1;
    [4, 8].forEach(dy => { ctx.beginPath(); ctx.moveTo(cx - 4, cy + dy); ctx.lineTo(cx + 4, cy + dy); ctx.stroke(); });
    // Fühler
    ctx.strokeStyle = '#7d6a9a'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - 2, cy - 7); ctx.quadraticCurveTo(cx - 6, cy - 14, cx - 9, cy - 15); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 2, cy - 7); ctx.quadraticCurveTo(cx + 6, cy - 14, cx + 9, cy - 15); ctx.stroke();
    // Glühende Augen
    glowDot(ctx, cx - 2.5, cy - 5, 4.5, 'rgba(255, 80, 140, 0.9)');
    glowDot(ctx, cx + 2.5, cy - 5, 4.5, 'rgba(255, 80, 140, 0.9)');
    ctx.fillStyle = '#ffd0e0';
    ctx.beginPath(); ctx.arc(cx - 2.5, cy - 5, 1.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 2.5, cy - 5, 1.2, 0, TAU); ctx.fill();
  }

  // ------------------------------------------------------ Stachelschnecke
  // Frame 44×32, Blick nach rechts, Boden bei y = 31
  function drawSnail(ctx, f) {
    const s = f === 1 ? 2 : 0;
    // Fuß
    ctx.beginPath();
    ctx.moveTo(3, 31);
    ctx.quadraticCurveTo(4, 24, 14, 23);
    ctx.lineTo(32 + s, 22);
    ctx.quadraticCurveTo(40 + s, 20, 40 + s, 27);
    ctx.quadraticCurveTo(40 + s, 31, 36 + s, 31);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 20, 0, 31);
    g.addColorStop(0, '#8fc7b8'); g.addColorStop(1, '#4b7f78');
    ctx.fillStyle = g; ctx.fill();
    // Augenstiele
    ctx.strokeStyle = '#7fb8aa'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(35 + s, 23); ctx.quadraticCurveTo(36 + s, 14, 34 + s, 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(37 + s, 23); ctx.quadraticCurveTo(40 + s, 16, 41 + s, 11); ctx.stroke();
    [[34 + s, 8], [41 + s, 10]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 2.6, 0, TAU); ctx.fillStyle = '#f4fff8'; ctx.fill();
      ctx.beginPath(); ctx.arc(x + 0.8, y + 0.3, 1.3, 0, TAU); ctx.fillStyle = '#10231f'; ctx.fill();
    });
    // Stacheln
    ctx.fillStyle = '#e6d6b8';
    const cx = 18, cy = 15;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 1.05 + i * (Math.PI * 0.95 / 6);
      const bx = cx + Math.cos(a) * 10, by = cy + Math.sin(a) * 10;
      const tx = cx + Math.cos(a) * 17, ty = cy + Math.sin(a) * 17;
      const px = Math.cos(a + Math.PI / 2) * 3, py = Math.sin(a + Math.PI / 2) * 3;
      ctx.beginPath(); ctx.moveTo(bx + px, by + py); ctx.lineTo(tx, ty); ctx.lineTo(bx - px, by - py); ctx.closePath(); ctx.fill();
    }
    // Haus
    ctx.beginPath(); ctx.arc(cx, cy, 11, 0, TAU);
    ctx.fillStyle = radial(ctx, cx - 3, cy - 4, 14, [[0, '#8a5a7c'], [1, '#3a2236']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(230, 180, 210, 0.55)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let t = 0; t < 14; t += 0.2) {
      const r = 1 + t * 0.62, a = t * 0.9;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // -------------------------------------------------------------- Kacheln
  // 0 leer, 1 Erde oben, 2/3 Erde innen, 4 Ecke links, 5 Ecke rechts, 6 Säule,
  // 7–10 Ast links/mitte/rechts/einzeln, 11 Kante links, 12 Kante rechts
  function drawTiles(ctx) {
    const T = 32;
    const rand = rng(7);

    function earth(x, seed) {
      const r = rng(seed);
      const g = ctx.createLinearGradient(0, 0, 0, T);
      g.addColorStop(0, '#2d2138'); g.addColorStop(1, '#241a2e');
      ctx.fillStyle = g; ctx.fillRect(x, 0, T, T);
      for (let i = 0; i < 5; i++) {
        ellipse(ctx, x + 3 + r() * 26, 3 + r() * 26, 1.5 + r() * 2.5, 1 + r() * 1.6, r() * 3);
        ctx.fillStyle = r() < 0.5 ? '#3a2d48' : '#1e1626'; ctx.fill();
      }
      ctx.strokeStyle = 'rgba(20, 14, 28, 0.35)'; ctx.lineWidth = 1;
      ctx.beginPath();
      const sx = x + 4 + r() * 20, sy = 6 + r() * 18;
      ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 4, sy + 3, sx + 6 + r() * 4, sy + 1 + r() * 5); ctx.stroke();
      if (r() < 0.35) glowDot(ctx, x + 4 + r() * 24, 6 + r() * 22, 2.5, 'rgba(120, 220, 255, 0.55)');
    }

    function moss(x, left, right) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + T, 0); ctx.lineTo(x + T, 7);
      for (let i = T; i >= 0; i -= 4) ctx.lineTo(x + i, 7 + ((i / 4) % 2 ? 3 : 0) + rand() * 2);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, 0, 0, 10);
      g.addColorStop(0, '#5fbf72'); g.addColorStop(1, '#2f6a45');
      ctx.fillStyle = g; ctx.fill();
      ctx.fillStyle = '#9af0a6'; ctx.fillRect(x, 0, T, 1.5);
      for (let i = 0; i < 3; i++) glowDot(ctx, x + 4 + rand() * 24, 3 + rand() * 3, 2.2, 'rgba(190, 255, 180, 0.8)');
      if (left) { ctx.fillStyle = '#2f6a45'; ctx.fillRect(x, 0, 3, 14); ctx.fillStyle = '#5fbf72'; ctx.fillRect(x, 0, 1.5, 12); }
      if (right) { ctx.fillStyle = '#2f6a45'; ctx.fillRect(x + T - 3, 0, 3, 14); ctx.fillStyle = '#5fbf72'; ctx.fillRect(x + T - 1.5, 0, 1.5, 12); }
      ctx.restore();
    }

    function roundedClip(x, left, right) {
      const r = 9;
      ctx.beginPath();
      ctx.moveTo(x + (left ? r : 0), 0);
      ctx.lineTo(x + T - (right ? r : 0), 0);
      if (right) ctx.quadraticCurveTo(x + T, 0, x + T, r); else ctx.lineTo(x + T, 0);
      ctx.lineTo(x + T, T); ctx.lineTo(x, T);
      if (left) { ctx.lineTo(x, r); ctx.quadraticCurveTo(x, 0, x + r, 0); } else ctx.lineTo(x, 0);
      ctx.closePath();
      ctx.clip();
    }

    function topTile(i, left, right) {
      const x = i * T;
      ctx.save(); roundedClip(x, left, right);
      earth(x, 100 + i); moss(x, left, right);
      ctx.restore();
    }

    topTile(1, false, false);
    earth(2 * T, 11);
    earth(3 * T, 12);
    topTile(4, true, false);
    topTile(5, false, true);
    topTile(6, true, true);

    // Äste (nur oben begehbar)
    function branch(i, capL, capR) {
      const x = i * T, y0 = 3, h = 13;
      ctx.save();
      const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
      g.addColorStop(0, '#7a5544'); g.addColorStop(1, '#3d2822');
      ctx.fillStyle = g;
      const l = capL ? x + 4 : x, r = capR ? x + T - 4 : x + T;
      ctx.fillRect(l, y0, r - l, h);
      ctx.strokeStyle = 'rgba(30, 18, 14, 0.6)'; ctx.lineWidth = 1;
      for (let k = 0; k < 3; k++) {
        const bx = x + 4 + k * 10 + (i % 2) * 3;
        ctx.beginPath(); ctx.moveTo(bx, y0 + 4); ctx.lineTo(bx + 6, y0 + 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + 2, y0 + 9); ctx.lineTo(bx + 7, y0 + 10); ctx.stroke();
      }
      [[capL, x + 5], [capR, x + T - 5]].forEach(([on, cx]) => {
        if (!on) return;
        ellipse(ctx, cx, y0 + h / 2, 5, h / 2); ctx.fillStyle = '#a9826a'; ctx.fill();
        ellipse(ctx, cx, y0 + h / 2, 2.6, 3.6); ctx.strokeStyle = '#6b4a3a'; ctx.stroke();
      });
      ctx.fillStyle = '#5fbf72'; ctx.fillRect(l + 1, y0 - 1, r - l - 2, 2.5);
      glowDot(ctx, x + 10 + (i % 3) * 5, y0, 2.4, 'rgba(190, 255, 180, 0.8)');
      ctx.restore();
    }
    branch(7, true, false);
    branch(8, false, false);
    branch(9, false, true);
    branch(10, true, true);

    // Seitenkanten
    earth(11 * T, 13);
    ctx.fillStyle = 'rgba(14, 9, 20, 0.55)'; ctx.fillRect(11 * T, 0, 3, T);
    earth(12 * T, 14);
    ctx.fillStyle = 'rgba(14, 9, 20, 0.55)'; ctx.fillRect(12 * T + T - 3, 0, 3, T);
  }

  // ---------------------------------------------------------- Hintergrund
  function drawSky(ctx, w, h) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#080b26'); g.addColorStop(0.55, '#1b1745'); g.addColorStop(1, '#2d1f52');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const r = rng(42);
    for (let i = 0; i < 170; i++) {
      const x = r() * w, y = r() * h * 0.75, s = r() < 0.12 ? 1.6 : 0.9;
      ctx.globalAlpha = 0.25 + r() * 0.65;
      ctx.fillStyle = r() < 0.2 ? '#ffe9b0' : '#dfe8ff';
      ctx.fillRect(x, y, s, s);
    }
    ctx.globalAlpha = 1;
    // Mond
    const mx = 760, my = 108;
    ctx.fillStyle = radial(ctx, mx, my, 170, [[0, 'rgba(220, 230, 255, 0.35)'], [1, 'rgba(220, 230, 255, 0)']]);
    ctx.fillRect(mx - 170, my - 170, 340, 340);
    ctx.beginPath(); ctx.arc(mx, my, 40, 0, TAU);
    ctx.fillStyle = radial(ctx, mx - 10, my - 10, 50, [[0, '#fffdf0'], [1, '#d9d6c0']]);
    ctx.fill();
    [[-12, -6, 7], [10, 8, 5], [4, -16, 4], [-6, 16, 3.5]].forEach(([dx, dy, cr]) => {
      ctx.beginPath(); ctx.arc(mx + dx, my + dy, cr, 0, TAU);
      ctx.fillStyle = 'rgba(170, 165, 140, 0.35)'; ctx.fill();
    });
    // Wolkenschleier
    for (let i = 0; i < 6; i++) {
      const cx = r() * w, cy = 60 + r() * 220;
      ellipse(ctx, cx, cy, 120 + r() * 120, 10 + r() * 12);
      ctx.fillStyle = 'rgba(150, 140, 210, 0.07)'; ctx.fill();
    }
  }

  // Baum-Silhouetten, nahtlos kachelbar (Breite w)
  function drawTrees(ctx, w, h, opt) {
    const r = rng(opt.seed);
    const shapes = [];
    for (let i = 0; i < opt.count; i++) shapes.push({ x: r() * w, s: opt.minS + r() * (opt.maxS - opt.minS), kind: r() });
    ctx.fillStyle = opt.color;
    for (const dx of [-w, 0, w]) {
      for (const t of shapes) {
        const x = t.x + dx, base = opt.base;
        const tw = 8 * t.s, th = 190 * t.s;
        ctx.fillRect(x - tw / 2, base - th, tw, th + h);
        if (t.kind < 0.55) {
          // Tanne
          for (let k = 0; k < 4; k++) {
            const y = base - th * 0.35 - k * th * 0.17, ww = (60 - k * 11) * t.s;
            ctx.beginPath(); ctx.moveTo(x - ww, y); ctx.lineTo(x, y - th * 0.3); ctx.lineTo(x + ww, y); ctx.closePath(); ctx.fill();
          }
        } else {
          // Laubbaum
          [[0, -th, 46], [-30, -th * 0.82, 34], [30, -th * 0.84, 36], [0, -th * 0.7, 40]].forEach(([ox, oy, rr]) => {
            ctx.beginPath(); ctx.arc(x + ox * t.s, base + oy, rr * t.s, 0, TAU); ctx.fill();
          });
        }
      }
    }
    // Bodenwelle
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, opt.base - 6 + Math.sin((x / w) * TAU * 2) * 8);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    if (opt.dots) {
      for (let i = 0; i < opt.dots; i++) glowDot(ctx, r() * w, opt.base - 40 - r() * 200, 3, 'rgba(210, 255, 140, 0.55)');
    }
  }

  // ------------------------------------------------------------ Objekte
  function drawShroom(ctx, f) {
    const sq = f === 1;
    const cx = 18, base = 34;
    // Stiel
    ctx.fillStyle = '#e9e1cc';
    const sh = sq ? 9 : 14;
    ctx.beginPath();
    ctx.moveTo(cx - 5, base); ctx.quadraticCurveTo(cx - 4, base - sh / 2, cx - 4, base - sh);
    ctx.lineTo(cx + 4, base - sh); ctx.quadraticCurveTo(cx + 4, base - sh / 2, cx + 5, base);
    ctx.closePath(); ctx.fill();
    // Hut
    const cy = base - sh, rx = sq ? 18 : 16, ry = sq ? 9 : 13;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = radial(ctx, cx - 4, cy - ry * 0.6, rx * 1.4, [[0, '#c8fdff'], [0.45, '#6ef0ff'], [1, '#1e9cc4']]);
    ctx.fill();
    ctx.fillStyle = 'rgba(30, 120, 160, 0.9)'; ctx.fillRect(cx - rx, cy - 1, rx * 2, 2.5);
    [[-8, -5, 2.4], [2, -9, 2.8], [9, -4, 2]].forEach(([dx, dy, rr]) => {
      ctx.beginPath(); ctx.arc(cx + dx, cy + dy * (ry / 13), rr, 0, TAU); ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'; ctx.fill();
    });
  }

  function drawLantern(ctx, on) {
    // Pfosten
    ctx.fillStyle = '#3b2a2a'; ctx.fillRect(13, 20, 3, 36);
    ctx.fillStyle = '#2a1d1d'; ctx.fillRect(9, 53, 11, 3);
    // Gehäuse
    ctx.fillStyle = '#2b2430';
    ctx.beginPath(); ctx.moveTo(7, 7); ctx.lineTo(14.5, 1); ctx.lineTo(22, 7); ctx.closePath(); ctx.fill();
    ctx.fillRect(6, 20, 17, 3);
    // Glas
    ctx.fillStyle = on ? radial(ctx, 14.5, 14, 10, [[0, '#fffbe0'], [0.5, '#ffd36a'], [1, '#e08a2a']]) : '#273047';
    ctx.fillRect(8, 7, 13, 13);
    ctx.strokeStyle = '#2b2430'; ctx.lineWidth = 1.6;
    ctx.strokeRect(8, 7, 13, 13);
    ctx.beginPath(); ctx.moveTo(14.5, 7); ctx.lineTo(14.5, 20); ctx.stroke();
    if (!on) { ctx.fillStyle = 'rgba(160, 180, 220, 0.25)'; ctx.fillRect(9, 8, 4, 5); }
  }

  function drawFlower(ctx, open) {
    const cx = 28;
    // Stiel und Blätter
    ctx.strokeStyle = '#3f8a57'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, 96); ctx.bezierCurveTo(cx - 6, 74, cx + 6, 54, cx, 36); ctx.stroke();
    ctx.fillStyle = '#4fa86a';
    [[cx - 2, 74, -1], [cx + 1, 60, 1]].forEach(([x, y, s]) => {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 14 * s, y - 12, x + 20 * s, y - 2);
      ctx.quadraticCurveTo(x + 10 * s, y + 4, x, y); ctx.fill();
    });
    if (!open) {
      ctx.beginPath(); ctx.moveTo(cx, 16);
      ctx.bezierCurveTo(cx + 12, 22, cx + 9, 36, cx, 38);
      ctx.bezierCurveTo(cx - 9, 36, cx - 12, 22, cx, 16);
      ctx.fillStyle = radial(ctx, cx, 28, 16, [[0, '#f4fbff'], [1, '#8fb4e8']]);
      ctx.fill();
      ctx.strokeStyle = 'rgba(90, 120, 190, 0.6)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, 18); ctx.lineTo(cx, 37); ctx.stroke();
      return;
    }
    const cy = 30;
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * TAU - Math.PI / 2;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(13, 0, 13, 6.5, 0, 0, TAU);
      ctx.fillStyle = radial(ctx, 6, 0, 20, [[0, '#ffffff'], [1, '#a9c8f5']]);
      ctx.fill();
      ctx.restore();
    }
    glowDot(ctx, cx, cy, 12, 'rgba(255, 236, 140, 1)');
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, TAU); ctx.fillStyle = '#ffe48a'; ctx.fill();
  }

  function drawThorns(ctx) {
    ctx.strokeStyle = '#4a2340'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 29); ctx.bezierCurveTo(8, 22, 16, 32, 32, 26); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 24); ctx.bezierCurveTo(10, 30, 22, 20, 32, 30); ctx.stroke();
    const spikes = [[3, 26, 13], [10, 25, 19], [17, 27, 11], [24, 25, 18], [30, 27, 12]];
    spikes.forEach(([x, y, hgt]) => {
      ctx.beginPath(); ctx.moveTo(x - 3.5, y); ctx.lineTo(x, y - hgt); ctx.lineTo(x + 3.5, y); ctx.closePath();
      const g = ctx.createLinearGradient(0, y - hgt, 0, y);
      g.addColorStop(0, '#f2d0e2'); g.addColorStop(0.4, '#b0608e'); g.addColorStop(1, '#4a2340');
      ctx.fillStyle = g; ctx.fill();
    });
  }

  function drawStar(ctx, w) {
    const c = w / 2;
    glowDot(ctx, c, c, c, 'rgba(255, 230, 140, 0.75)');
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 4.8 : 11, a = i / 10 * TAU - Math.PI / 2;
      const x = c + Math.cos(a) * r, y = c + Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = radial(ctx, c - 2, c - 3, 12, [[0, '#fffbe6'], [1, '#ffcf4a']]);
    ctx.fill();
    ctx.strokeStyle = '#fff6cf'; ctx.lineWidth = 1.2; ctx.stroke();
  }

  function drawDeco(ctx, f) {
    // Boden bei y = 24
    if (f === 0) { // Grasbüschel
      ctx.strokeStyle = '#4fae66'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      [[8, -6, 14], [12, -2, 18], [16, 3, 15], [20, 6, 11], [24, 8, 8]].forEach(([x, b, hh]) => {
        ctx.beginPath(); ctx.moveTo(x, 24); ctx.quadraticCurveTo(x + b * 0.3, 24 - hh * 0.6, x + b * 0.6, 24 - hh); ctx.stroke();
      });
      glowDot(ctx, 15, 8, 2.5, 'rgba(200, 255, 170, 0.8)');
    } else if (f === 1) { // Leuchtpilzchen
      [[10, 9, 5], [18, 13, 6.5], [24, 7, 4]].forEach(([x, hh, r]) => {
        ctx.fillStyle = '#e0d8c4'; ctx.fillRect(x - 1, 24 - hh, 2, hh);
        ctx.beginPath(); ctx.ellipse(x, 24 - hh, r, r * 0.7, 0, Math.PI, 0); ctx.closePath();
        ctx.fillStyle = radial(ctx, x, 24 - hh - 2, r * 1.5, [[0, '#d0fbff'], [1, '#3fbcdc']]); ctx.fill();
      });
    } else if (f === 2) { // Farn
      ctx.strokeStyle = '#3d8f5a'; ctx.lineWidth = 1.4;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(16, 24); ctx.quadraticCurveTo(16 + s * 4, 10, 16 + s * 13, 6); ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const t = 0.3 + k * 0.17, x = 16 + s * 13 * t, y = 24 - 18 * t;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 4, y - 3); ctx.stroke();
        }
      }
    } else { // Blümchen
      ctx.strokeStyle = '#4fae66'; ctx.lineWidth = 1.2;
      [[9, 12], [17, 16], [24, 10]].forEach(([x, hh], i) => {
        ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, 24 - hh); ctx.stroke();
        ctx.fillStyle = i === 1 ? '#f3c6ff' : '#c9b8ff';
        for (let p = 0; p < 5; p++) {
          const a = p / 5 * TAU;
          ctx.beginPath(); ctx.arc(x + Math.cos(a) * 2.4, 24 - hh + Math.sin(a) * 2.4, 1.7, 0, TAU); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(x, 24 - hh, 1.3, 0, TAU); ctx.fillStyle = '#fff3a0'; ctx.fill();
      });
    }
  }

  // ---------------------------------------------- Schwebende und morsche Äste
  function drawPlank(ctx, w, crumble) {
    const g = ctx.createLinearGradient(0, 2, 0, 16);
    g.addColorStop(0, crumble ? '#8a7560' : '#7a5544'); g.addColorStop(1, crumble ? '#453a34' : '#3d2822');
    ctx.fillStyle = g;
    ctx.fillRect(1, 2, w - 2, 13);
    ctx.fillStyle = crumble ? '#c9a86a' : '#8ff4ff';
    ctx.fillRect(2, 1, w - 4, 2.5);
    ctx.strokeStyle = 'rgba(20, 12, 10, 0.75)'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (crumble) {
      ctx.moveTo(9, 3); ctx.lineTo(13, 8); ctx.lineTo(10, 15);
      ctx.moveTo(22, 3); ctx.lineTo(20, 9); ctx.lineTo(24, 14);
    } else {
      for (let x = 10; x < w - 10; x += 18) { ctx.moveTo(x, 8); ctx.lineTo(x + 9, 9); }
    }
    ctx.stroke();
    if (!crumble) [14, w / 2, w - 14].forEach(x => glowDot(ctx, x, 15, 3.5, 'rgba(140, 240, 255, 0.9)'));
  }

  // ------------------------------------------------------------ Fadenspinne
  // Frame 40×30
  function drawSpider(ctx, f) {
    ctx.strokeStyle = '#8d76b8'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const y = 10 + i * 4, spread = f ? 3 : 0;
        ctx.beginPath(); ctx.moveTo(20 + s * 6, y);
        ctx.quadraticCurveTo(20 + s * 15, y - 8 + i * 2, 20 + s * (17 - spread), y + 2 + i * 1.5);
        ctx.stroke();
      }
    }
    ellipse(ctx, 20, 14, 10, 11);
    ctx.fillStyle = radial(ctx, 17, 9, 15, [[0, '#7a5a9c'], [1, '#2c1d44']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 170, 255, 0.7)'; ctx.lineWidth = 1; ctx.stroke();
    for (const s of [-1, 1]) {
      glowDot(ctx, 20 + s * 4, 19, 4.5, 'rgba(255, 90, 140, 0.95)');
      ctx.beginPath(); ctx.arc(20 + s * 4, 19, 1.4, 0, TAU); ctx.fillStyle = '#ffe0ea'; ctx.fill();
    }
  }

  // ----------------------------------------------------------- Schattenkauz
  // Frame 96×72: 0/1 fliegen, 2 benommen
  function drawOwl(ctx, f) {
    const cx = 48, stun = f === 2;
    const wy = stun ? 26 : f === 0 ? -16 : 12;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + s * 14, 30);
      ctx.quadraticCurveTo(cx + s * 34, 24 + wy, cx + s * 47, 34 + wy);
      ctx.quadraticCurveTo(cx + s * 38, 40 + wy * 0.5, cx + s * 34, 48 + wy * 0.4);
      ctx.quadraticCurveTo(cx + s * 26, 46, cx + s * 14, 52);
      ctx.closePath();
      ctx.fillStyle = '#372a5a'; ctx.fill();
      ctx.strokeStyle = 'rgba(180, 150, 240, 0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    // Ohren und Körper
    ctx.fillStyle = '#453470';
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx + s * 7, 16); ctx.lineTo(cx + s * 19, 3); ctx.lineTo(cx + s * 20, 24); ctx.closePath(); ctx.fill();
    }
    ellipse(ctx, cx, 40, 23, 28);
    ctx.fillStyle = radial(ctx, cx - 6, 28, 38, [[0, '#6a519c'], [1, '#251a40']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(180, 150, 240, 0.6)'; ctx.stroke();
    ctx.strokeStyle = 'rgba(190, 165, 240, 0.45)';
    [[-8, 48], [8, 48], [0, 55], [-12, 58], [12, 58]].forEach(([dx, y]) => { ctx.beginPath(); ctx.arc(cx + dx, y, 4, 0.2, Math.PI - 0.2); ctx.stroke(); });
    for (const s of [-1, 1]) {
      const x = cx + s * 10;
      ctx.beginPath(); ctx.arc(x, 29, 9.5, 0, TAU); ctx.fillStyle = '#d9ccff'; ctx.fill();
      if (stun) {
        ctx.strokeStyle = '#2a1d44'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 4, 25); ctx.lineTo(x + 4, 33); ctx.moveTo(x + 4, 25); ctx.lineTo(x - 4, 33); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(x, 29, 5.5, 0, TAU); ctx.fillStyle = '#ff4f8a'; ctx.fill();
        ctx.beginPath(); ctx.arc(x, 29, 2.4, 0, TAU); ctx.fillStyle = '#1a0c26'; ctx.fill();
      }
    }
    ctx.beginPath(); ctx.moveTo(cx - 4, 35); ctx.lineTo(cx + 4, 35); ctx.lineTo(cx, 44); ctx.closePath(); ctx.fillStyle = '#ffc95a'; ctx.fill();
  }

  // ------------------------------------------------------------ Aufbau
  F.makeTextures = function (scene) {
    const P = window.Phaser;

    sheet(scene, 'funke', 40, 40, 8, (ctx, i) => drawFunke(ctx, i));
    sheet(scene, 'moth', 52, 40, 2, (ctx, i) => drawMoth(ctx, i));
    sheet(scene, 'snail', 44, 32, 2, (ctx, i) => drawSnail(ctx, i));
    sheet(scene, 'shroom', 36, 34, 2, (ctx, i) => drawShroom(ctx, i));
    sheet(scene, 'lantern', 28, 56, 2, (ctx, i) => drawLantern(ctx, i === 1));
    sheet(scene, 'flower', 56, 96, 2, (ctx, i) => drawFlower(ctx, i === 1));
    sheet(scene, 'deco', 32, 24, 4, (ctx, i) => drawDeco(ctx, i));

    sheet(scene, 'spider', 40, 30, 2, (ctx, i) => drawSpider(ctx, i));
    sheet(scene, 'owl', 96, 72, 3, (ctx, i) => drawOwl(ctx, i));
    canvasTex(scene, 'mover', 96, 20, ctx => drawPlank(ctx, 96, false));
    canvasTex(scene, 'crumble', 32, 20, ctx => drawPlank(ctx, 32, true));

    canvasTex(scene, 'tiles', 32 * 13, 32, ctx => drawTiles(ctx));
    scene.textures.get('tiles').setFilter(P.Textures.FilterMode.NEAREST);

    canvasTex(scene, 'thorns', 32, 32, ctx => drawThorns(ctx));
    canvasTex(scene, 'star', 32, 32, (ctx, w) => drawStar(ctx, w));
    canvasTex(scene, 'orb', 24, 24, ctx => {
      ctx.fillStyle = radial(ctx, 12, 12, 12, [[0, '#ffffff'], [0.25, '#fff6b0'], [0.6, 'rgba(255, 220, 90, 0.45)'], [1, 'rgba(255, 220, 90, 0)']]);
      ctx.fillRect(0, 0, 24, 24);
    });
    canvasTex(scene, 'moondrop', 32, 32, ctx => {
      glowDot(ctx, 16, 17, 16, 'rgba(170, 220, 255, 0.7)');
      ctx.beginPath(); ctx.moveTo(16, 5);
      ctx.bezierCurveTo(22, 13, 24, 18, 22, 22);
      ctx.bezierCurveTo(19, 28, 13, 28, 10, 22);
      ctx.bezierCurveTo(8, 18, 10, 13, 16, 5);
      ctx.fillStyle = radial(ctx, 14, 18, 12, [[0, '#ffffff'], [1, '#9fd8ff']]);
      ctx.fill();
    });
    canvasTex(scene, 'glow', 128, 128, ctx => {
      ctx.fillStyle = radial(ctx, 64, 64, 64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [0.6, 'rgba(255,255,255,0.15)'], [1, 'rgba(255,255,255,0)']]);
      ctx.fillRect(0, 0, 128, 128);
    });
    canvasTex(scene, 'spark', 12, 12, ctx => {
      ctx.fillStyle = radial(ctx, 6, 6, 6, [[0, 'rgba(255,255,255,1)'], [0.4, 'rgba(255,255,255,0.7)'], [1, 'rgba(255,255,255,0)']]);
      ctx.fillRect(0, 0, 12, 12);
    });
    canvasTex(scene, 'dust', 10, 10, ctx => {
      ctx.beginPath(); ctx.arc(5, 5, 4, 0, TAU); ctx.fillStyle = 'rgba(190, 170, 210, 0.8)'; ctx.fill();
    });

    canvasTex(scene, 'sky', 960, 540, (ctx, w, h) => drawSky(ctx, w, h));
    canvasTex(scene, 'treesFar', 512, 540, (ctx, w, h) => drawTrees(ctx, w, h, { seed: 3, count: 9, minS: 0.7, maxS: 1.1, base: 430, color: '#1c1a44', dots: 6 }));
    canvasTex(scene, 'treesNear', 512, 540, (ctx, w, h) => drawTrees(ctx, w, h, { seed: 9, count: 5, minS: 1.2, maxS: 1.7, base: 500, color: '#110e2a', dots: 0 }));

    // Animationen
    const A = scene.anims;
    const frames = list => list.map(frame => ({ key: 'funke', frame }));
    if (!A.exists('idle')) {
      A.create({ key: 'idle', frames: frames([0, 1]), frameRate: 2, repeat: -1 });
      A.create({ key: 'run', frames: frames([2, 3, 4, 5]), frameRate: 12, repeat: -1 });
      A.create({ key: 'fly', frames: frames([6, 7]), frameRate: 18, repeat: -1 });
      A.create({ key: 'moth-fly', frames: [{ key: 'moth', frame: 0 }, { key: 'moth', frame: 1 }], frameRate: 9, repeat: -1 });
      A.create({ key: 'snail-crawl', frames: [{ key: 'snail', frame: 0 }, { key: 'snail', frame: 1 }], frameRate: 3, repeat: -1 });
    }
  };
})();
