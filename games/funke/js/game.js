// Funke – Spiellogik (Phaser 4) und Bedienoberfläche

(() => {
  'use strict';
  const F = window.Funke;
  const P = window.Phaser;

  const W = 960, H = 540, T = 32;
  const FONT = '"Baloo 2", system-ui, sans-serif';
  const IS_TOUCH = window.matchMedia('(pointer: coarse)').matches;

  // Bewegung in Pixel und Sekunden
  const PHYS = {
    gravity: 1500, run: 230, accGround: 2200, accAir: 1400, decGround: 2600,
    jump: 590, jump2: 520, maxFall: 720, coyote: 0.1, buffer: 0.13,
    bounce: 960, stomp: 440, stompHigh: 560, minJump: 0.09, glideFall: 70,
  };
  // Licht: Menge 0–100. Unter FLOOR verglimmt es nicht weiter; ein Treffer
  // unterhalb von FLOOR kostet ein Leben.
  const LIGHT = { start: 60, max: 100, floor: 20, doubleJump: 8, hit: 30, orb: 5, big: 35, lantern: 20 };
  const SOLID = [1, 2, 3, 4, 5, 6, 11, 12];
  const ONEWAY = [7, 8, 9, 10];
  const ADD = P.BlendModes.ADD;

  F.touch = { left: false, right: false, jump: false };
  F.run = { level: 0, score: 0, lives: 3 };
  F.view = { w: W, h: H };    // sichtbarer Ausschnitt, auf Touchgeräten passend zum Schirm
  const approach = (v, target, step) => (v < target ? Math.min(v + step, target) : Math.max(v - step, target));
  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  // ================================================================ Szenen
  class BootScene extends P.Scene {
    constructor() { super('boot'); }
    create() {
      F.makeTextures(this);
      this.scene.start('play', { attract: true });
    }
  }

  class PlayScene extends P.Scene {
    constructor() { super('play'); }

    init(data) {
      this.attract = !!(data && data.attract);
    }

    create() {
      this.levelIndex = this.attract ? 0 : F.run.level;
      const level = this.level = F.LEVELS[this.levelIndex];
      const rows = this.rows = F.buildMap(level);
      const mapW = this.mapW = rows[0].length * T;
      const mapH = this.mapH = rows.length * T;

      // Kam die Pause, während die Szene noch startete, bleibt sie bestehen
      if (!this.attract && F.UI && F.UI.state === 'pause') this.scene.pause();

      this.physics.world.setBounds(0, 0, mapW, mapH + 200);
      this.physics.world.setBoundsCollision(true, true, false, false);

      // Hintergrund
      this.sky = this.add.image(0, 0, 'sky').setOrigin(0).setScrollFactor(0).setDepth(0);
      this.far = this.add.tileSprite(0, 0, 1180, H, 'treesFar').setOrigin(0).setScrollFactor(0).setDepth(1);
      this.near = this.add.tileSprite(0, 0, 1180, H, 'treesNear').setOrigin(0).setScrollFactor(0).setDepth(2);

      this.buildTiles();

      this.items = [];
      this.thorns = [];
      this.moths = [];
      this.snails = [];
      this.shrooms = [];
      this.lanterns = [];
      this.lights = [];       // Lichtquellen, die die Dunkelheit aufhellen: { x, y, r }
      this.goal = null;
      this.platforms = [];    // schwebende und morsche Äste
      this.spiders = [];
      this.boss = null;
      this.ride = null;
      this.clock = 0;
      let start = { x: 3 * T, y: mapH - 3 * T };
      const rand = F.rng(this.levelIndex * 101 + 5);

      for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < rows[r].length; c++) {
          const ch = rows[r][c];
          const cx = c * T + T / 2, cy = r * T + T / 2, bottom = (r + 1) * T;
          if (ch === 'P') start = { x: cx, y: bottom };
          else if (ch === 'o') this.addItem('orb', cx, cy);
          else if (ch === 'O') this.addItem('big', cx, cy);
          else if (ch === '*') this.addItem('star', cx, cy);
          else if (ch === '^') this.addThorns(cx, bottom);
          else if (ch === 'B') this.addShroom(cx, bottom);
          else if (ch === 'L') this.addLantern(cx, bottom);
          else if (ch === 'G') this.addGoal(cx, bottom);
          else if (ch === 'M') this.addMoth(cx, cy, rand);
          else if (ch === 'S') this.addSnail(cx, bottom);
          else if (ch === 'C') this.addCrumble(c * T, r * T);
          else if (ch === 'H') this.addMover(c * T, r * T, 4 * T, 0, 5);
          else if (ch === 'h') this.addMover(c * T, r * T, 6 * T, 0, 7);
          else if (ch === 'V') this.addMover(c * T, r * T, 0, -5 * T, 6);
          else if (ch === 'K') this.addSpider(cx, cy);
          else if (ch === 'Q') this.addBoss(cx, bottom);
          else if (ch >= '1' && ch <= '9') this.addHint(cx, cy, level.hints[+ch - 1]);
          else if (ch === '#' && this.cell(r - 1, c) === '.' && rand() < 0.3) this.addDeco(cx, r * T, rand);
        }
      }
      this.starsTotal = this.items.filter(i => i.kind === 'star').length;
      this.orbsTotal = this.items.filter(i => i.kind === 'orb').length;

      // Funke
      const p = this.player = this.physics.add.sprite(start.x, start.y - 19, 'funke', 0).setDepth(30);
      p.body.setSize(20, 24).setOffset(10, 14);
      p.setCollideWorldBounds(true);
      p.play('idle');
      this.physics.add.collider(p, this.layer);
      this.glow = this.add.image(p.x, p.y, 'glow').setBlendMode(ADD).setTint(0xe4ff8a).setDepth(29);
      this.checkpoint = { x: start.x, y: start.y };

      // Effekte
      const particles = (key, cfg, depth) => this.add.particles(0, 0, key, Object.assign({ emitting: false }, cfg)).setDepth(depth);
      this.fxSpark = particles('spark', { lifespan: { min: 300, max: 700 }, speed: { min: 40, max: 170 }, scale: { start: 0.9, end: 0 }, alpha: { start: 1, end: 0 }, blendMode: 'ADD', tint: 0xfff3a0 }, 115);
      this.fxStar = particles('spark', { lifespan: { min: 500, max: 1000 }, speed: { min: 60, max: 220 }, scale: { start: 1.3, end: 0 }, alpha: { start: 1, end: 0 }, blendMode: 'ADD', tint: [0xffe08a, 0xffffff, 0xffc95a] }, 115);
      this.fxBlue = particles('spark', { lifespan: { min: 300, max: 600 }, speed: { min: 50, max: 160 }, scale: { start: 1, end: 0 }, alpha: { start: 1, end: 0 }, blendMode: 'ADD', tint: 0x9fe8ff }, 115);
      this.fxPoof = particles('spark', { lifespan: 600, speed: { min: 30, max: 130 }, scale: { start: 1.4, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: 0x9a7acc }, 115);
      this.fxDust = particles('dust', { lifespan: 420, speedX: { min: -70, max: 70 }, speedY: { min: -50, max: -10 }, scale: { start: 0.8, end: 0.2 }, alpha: { start: 0.6, end: 0 } }, 28);

      // Glühwürmchen im Vordergrund
      this.flies = [];
      for (let i = 0; i < 22; i++) {
        const img = this.add.image(0, 0, 'spark').setScrollFactor(0).setBlendMode(ADD).setTint(0xd8ff7a).setDepth(110).setScale(0.4 + rand() * 0.6);
        this.flies.push({ img, x: rand() * 1180, y: rand() * H, vx: (rand() - 0.5) * 24, ph: rand() * 6.28, sp: 0.5 + rand(), depth: 0.3 + rand() * 0.5 });
      }

      // Kamera
      const cam = this.cameras.main;
      this.darkImg = null;
      this.applyView();
      if (this.attract) {
        cam.scrollX = 0;
      } else {
        cam.startFollow(p, true, 0.12, 0.12);
        cam.setDeadzone(F.view.w < 700 ? 40 : 140, 90);
        cam.fadeIn(400, 4, 5, 18);
      }

      // Tastatur
      const K = P.Input.Keyboard.KeyCodes;
      this.keys = this.input.keyboard.addKeys({
        left: K.LEFT, right: K.RIGHT, a: K.A, d: K.D, up: K.UP, w: K.W, space: K.SPACE,
      });
      // Sprung über das Tastenereignis merken, damit auch ganz kurze Tipper zählen
      this.jumpQueued = false;
      this.input.keyboard.on('keydown', e => {
        if (!e.repeat && (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW')) this.jumpQueued = true;
      });
      F.touch.queued = false;

      // Zustand
      this.light = LIGHT.start;
      this.stars = 0;
      this.orbs = 0;
      this.elapsed = 0;
      this.coyote = 0;
      this.buffer = 0;
      this.canDouble = true;
      this.jumpCut = false;
      this.bounced = false;
      this.invuln = 0;
      this.knock = 0;
      this.dying = false;
      this.done = false;
      this.facing = 1;
      this.prevJump = true;   // ein noch gedrückter Startknopf löst keinen Sprung aus
      this.wasOnGround = true;
      this.airVy = 0;
      this.combo = 0;
      this.lastOrb = -9;
      this.jumpTime = -9;
      this.lastBottom = p.body.bottom;
      this.goalHint = -9;

      if (!this.attract) F.UI.levelStarted(this);
    }

    // Passt Hintergrund, Dunkelheit und Kamera an die Größe des Spielfelds an
    applyView() {
      const { w, h } = F.view;
      const s = Math.max(w / W, h / H);
      this.sky.setScale(s).setPosition(w - W * s, h - H * s);
      this.far.y = this.near.y = h - H;

      // Dunkelheit: eine Canvas-Textur in halber Auflösung, in die die Lichter Löcher stanzen
      const tw = Math.ceil(w / 2), th = Math.ceil(h / 2);
      if (this.darkImg) { this.darkImg.destroy(); this.darkImg = null; }
      const old = this.textures.exists('dark') ? this.textures.get('dark') : null;
      if (!old || old.width !== tw || old.height !== th) {
        if (old) this.textures.remove('dark');
        this.textures.createCanvas('dark', tw, th);
      }
      this.darkTex = this.textures.get('dark');
      this.darkImg = this.add.image(0, 0, 'dark').setOrigin(0).setScrollFactor(0).setScale(2).setDepth(100);

      // Ist der Ausschnitt höher als die Karte, bleibt der Boden unten
      this.cameras.main.setBounds(0, Math.min(0, this.mapH - h), this.mapW, Math.max(this.mapH, h));
    }

    cell(r, c) {
      const rows = this.rows;
      if (r < 0) return '.';
      if (r >= rows.length || c < 0 || c >= rows[0].length) return '#';
      return rows[r][c];
    }

    buildTiles() {
      const rows = this.rows;
      const solid = (r, c) => this.cell(r, c) === '#';
      const data = rows.map((line, r) => [...line].map((ch, c) => {
        if (ch === '#') {
          const top = !solid(r - 1, c), l = !solid(r, c - 1), rr = !solid(r, c + 1);
          if (top) return l && rr ? 6 : l ? 4 : rr ? 5 : 1;
          if (l) return 11;
          if (rr) return 12;
          return (r * 7 + c * 13) % 5 === 0 ? 3 : 2;
        }
        if (ch === '=') {
          const l = this.cell(r, c - 1) === '=', rr = this.cell(r, c + 1) === '=';
          return !l && !rr ? 10 : !l ? 7 : !rr ? 9 : 8;
        }
        return -1;
      }));
      const map = this.make.tilemap({ data, tileWidth: T, tileHeight: T });
      const ts = map.addTilesetImage('tiles', 'tiles', T, T, 0, 0);
      this.layer = map.createLayer(0, ts, 0, 0).setDepth(10);
      this.layer.setCollision([...SOLID, ...ONEWAY]);
      this.layer.forEachTile(t => {
        if (ONEWAY.includes(t.index)) t.setCollision(false, false, true, false);
      });
    }

    // ------------------------------------------------------------ Objekte
    addItem(kind, x, y) {
      const key = kind === 'orb' ? 'orb' : kind === 'big' ? 'moondrop' : 'star';
      const tint = kind === 'star' ? 0xffe08a : kind === 'big' ? 0x9fd8ff : 0xfff3a0;
      const glow = this.add.image(x, y, 'glow').setBlendMode(ADD).setTint(tint).setDepth(19)
        .setScale(kind === 'orb' ? 0.35 : 0.65).setAlpha(kind === 'orb' ? 0.45 : 0.6);
      const img = this.add.image(x, y, key).setDepth(20);
      this.tweens.add({ targets: [img, glow], y: y - 4, duration: 800 + Math.random() * 400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      if (kind === 'star') this.tweens.add({ targets: img, angle: 360, duration: 6000, repeat: -1 });
      const light = { x, y, r: kind === 'orb' ? 44 : 80 };
      this.lights.push(light);
      this.items.push({ kind, x, y, img, glow, light, taken: false });
    }

    addThorns(x, bottom) {
      this.add.image(x, bottom, 'thorns').setOrigin(0.5, 1).setDepth(15);
      if (this.thorns.length % 2 === 0) this.lights.push({ x, y: bottom - 12, r: 36 });
      this.thorns.push({ x, rect: { x: x - 13, y: bottom - 15, w: 26, h: 15 } });
    }

    addShroom(x, bottom) {
      const glow = this.add.image(x, bottom - 22, 'glow').setBlendMode(ADD).setTint(0x7ef0ff).setScale(0.7).setAlpha(0.45).setDepth(14);
      const img = this.add.image(x, bottom, 'shroom', 0).setOrigin(0.5, 1).setDepth(15);
      this.lights.push({ x, y: bottom - 22, r: 110 });
      this.shrooms.push({ x, img, glow, rect: { x: x - 15, y: bottom - 30, w: 30, h: 30 } });
    }

    addLantern(x, bottom) {
      const glow = this.add.image(x, bottom - 42, 'glow').setBlendMode(ADD).setTint(0xffc860).setScale(1.1).setAlpha(0).setDepth(11);
      const img = this.add.image(x, bottom, 'lantern', 0).setOrigin(0.5, 1).setDepth(12);
      const light = { x, y: bottom - 42, r: 46 };
      this.lights.push(light);
      this.lanterns.push({ x, bottom, img, glow, light, lit: false, rect: { x: x - 16, y: bottom - 56, w: 32, h: 56 } });
    }

    addGoal(x, bottom) {
      const glow = this.add.image(x, bottom - 66, 'glow').setBlendMode(ADD).setTint(0xbfe0ff).setScale(1.3).setAlpha(0.55).setDepth(11);
      const img = this.add.image(x, bottom + 2, 'flower', 0).setOrigin(0.5, 1).setDepth(12);
      this.tweens.add({ targets: glow, alpha: 0.3, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      const light = { x, y: bottom - 66, r: 130 };
      this.lights.push(light);
      this.goal = { x, img, glow, light, rect: { x: x - 18, y: bottom - 92, w: 36, h: 92 } };
    }

    addMoth(x, y, rand) {
      const img = this.add.sprite(x, y, 'moth', 0).setDepth(25);
      img.play({ key: 'moth-fly', startFrame: rand() < 0.5 ? 0 : 1 });
      const light = { x, y, r: 30 };
      this.lights.push(light);
      this.moths.push({ img, light, x, y, x0: x, y0: y, range: 52, speed: 1 + rand() * 0.5, phase: rand() * 6.28, alive: true });
    }

    addSnail(x, bottom) {
      const s = this.physics.add.sprite(x, bottom - 16, 'snail', 0).setDepth(25);
      s.body.setSize(30, 20).setOffset(7, 12);
      s.setCollideWorldBounds(true);
      s.play('snail-crawl');
      s.dir = -1;
      this.physics.add.collider(s, this.layer);
      this.snails.push(s);
    }

    addHint(x, y, hint) {
      if (!hint) return;
      const text = typeof hint === 'string' ? hint : (IS_TOUCH ? hint.t : hint.k);
      const t = this.add.text(x, y, text, {
        fontFamily: FONT, fontSize: '19px', fontStyle: 'bold', color: '#eef3ff',
        stroke: '#0a0820', strokeThickness: 5, align: 'center',
        wordWrap: IS_TOUCH ? { width: 340 } : undefined,
      }).setOrigin(0, 0.5).setDepth(118).setAlpha(0.92);
      this.tweens.add({ targets: t, y: y - 5, duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    }

    addDeco(x, top, rand) {
      const frame = Math.floor(rand() * 4);
      this.add.image(x + (rand() - 0.5) * 10, top + 3, 'deco', frame).setOrigin(0.5, 1).setDepth(11);
      if (frame === 1) this.lights.push({ x, y: top - 8, r: 38 });
    }

    addPlatform(pl, key) {
      pl.img = this.add.image(pl.x, pl.y - 2, key).setOrigin(0).setDepth(13);
      pl.x0 = pl.oldX = pl.x;
      pl.y0 = pl.oldY = pl.y;
      pl.active = true;
      this.platforms.push(pl);
    }

    addMover(x, y, dx, dy, period) {
      const light = { x: x + 48, y: y + 6, r: 84 };
      this.lights.push(light);
      this.addPlatform({ x, y, w: 96, dx, dy, period, light }, 'mover');
    }

    addCrumble(x, y) {
      this.lights.push({ x: x + 16, y: y + 6, r: 40 });
      this.addPlatform({ x, y, w: 32, crumble: true, timer: 0 }, 'crumble');
    }

    addSpider(x, y) {
      const thread = this.add.rectangle(x, y - 16, 1.5, 1, 0xbfb0e8, 0.6).setOrigin(0.5, 0).setDepth(24);
      const img = this.add.sprite(x, y, 'spider', 0).setDepth(25);
      const light = { x, y, r: 44 };
      this.lights.push(light);
      this.spiders.push({ img, thread, light, x, y, y0: y, state: 'idle', t: 0, alive: true });
    }

    addBoss(x, floor) {
      const y = floor - 190;
      const img = this.add.sprite(x, y, 'owl', 0).setDepth(26);
      const light = { x, y, r: 130 };
      this.lights.push(light);
      this.boss = { img, light, x, y, x0: x, hoverY: y, floor, hp: 3, state: 'sleep', t: 0, safe: 0, tx: x, min: x - 14 * T, max: x + 14 * T, alive: true };
    }

    updatePlatforms(dt) {
      this.clock += dt;
      for (const pl of this.platforms) {
        pl.oldX = pl.x; pl.oldY = pl.y;
        if (pl.period) {
          const k = (1 - Math.cos(this.clock * Math.PI * 2 / pl.period)) / 2;
          pl.x = pl.x0 + pl.dx * k;
          pl.y = pl.y0 + pl.dy * k;
          pl.img.setPosition(pl.x, pl.y - 2);
          pl.light.x = pl.x + 48; pl.light.y = pl.y + 6;
        } else if (pl.timer > 0) {
          pl.timer += dt;
          if (pl.active) {
            pl.img.x = pl.x + Math.sin(pl.timer * 60) * 2;
            if (pl.timer > 0.55) {
              pl.active = false;
              this.fxDust.explode(6, pl.x + 16, pl.y + 8);
              F.Sound.crumble();
              this.tweens.add({ targets: pl.img, y: pl.y + 70, alpha: 0, duration: 450, ease: 'Quad.in' });
            }
          } else if (pl.timer > 3.2) this.restorePlatform(pl);
        }
      }
    }

    restorePlatform(pl) {
      this.tweens.killTweensOf(pl.img);
      pl.timer = 0;
      pl.active = true;
      pl.img.setPosition(pl.x, pl.y - 2).setAlpha(1);
    }

    // Äste, die nicht zur Kachelkarte gehören: tragen und mitnehmen
    rideStep() {
      const b = this.player.body;
      const over = pl => b.x + b.width > pl.x + 1 && b.x < pl.x + pl.w - 1;
      let ride = null;
      if (b.velocity.y >= 0) {
        const cur = this.ride;
        if (cur && cur.active) {
          b.position.x += cur.x - cur.oldX;
          if (over(cur)) ride = cur;
        }
        if (!ride) {
          ride = this.platforms.find(pl => pl.active && over(pl) && this.lastBottom <= pl.oldY + 3 && b.bottom >= pl.y - 1) || null;
        }
      }
      if (ride) {
        b.position.y = ride.y - b.height;
        b.velocity.y = 0;
        for (const pl of this.platforms) {
          if (pl.crumble && pl.active && !pl.timer && over(pl) && Math.abs(pl.y - ride.y) < 1) pl.timer = 0.001;
        }
      }
      b.setAllowGravity(!ride);
      this.ride = ride;
      this.lastBottom = b.bottom;
    }

    // ------------------------------------------------------------ Ablauf
    update(time, delta) {
      const dt = Math.min(delta / 1000, 1 / 30);
      const t = time / 1000;
      const cam = this.cameras.main;

      this.updatePlatforms(dt);
      if (this.attract) {
        cam.scrollX += 38 * dt;
        if (cam.scrollX >= this.mapW - F.view.w - 1) cam.scrollX = 0;
      } else if (this.done) {
        const b = this.player.body;
        b.setVelocityX(b.velocity.x * 0.88);
        if (b.blocked.down && this.player.anims.currentAnim.key !== 'idle') this.player.play('idle');
      } else if (!this.dying) {
        this.updatePlayer(dt);
        this.checkContacts();
        this.elapsed += dt;
        if (this.level.decay && this.light > LIGHT.floor) {
          this.light = Math.max(LIGHT.floor, this.light - this.level.decay * dt);
        }
        if (this.player.y > this.mapH + 40) this.die(true);
      }

      this.updateEnemies(t, dt);
      if (!this.attract) {
        // Auf schmalen Schirmen etwas in Laufrichtung vorausschauen
        const lead = F.view.w < 700 ? -this.facing * 70 : 0;
        cam.followOffset.x += (lead - cam.followOffset.x) * Math.min(1, dt * 3);
      }
      this.updateVisuals(dt, t);
      this.drawDarkness(t);
      if (!this.attract) F.UI.hud(this);
    }

    updatePlayer(dt) {
      const p = this.player, b = p.body, k = this.keys, tc = F.touch;
      const left = k.left.isDown || k.a.isDown || tc.left;
      const right = k.right.isDown || k.d.isDown || tc.right;
      const jumpHeld = k.space.isDown || k.up.isDown || k.w.isDown || tc.jump;
      const jumpPressed = this.jumpQueued || F.touch.queued || (jumpHeld && !this.prevJump);
      this.jumpQueued = false;
      F.touch.queued = false;
      this.prevJump = jumpHeld;
      this.rideStep();
      const onGround = b.blocked.down || !!this.ride;

      if (onGround) {
        if (!this.wasOnGround && this.airVy > 380) {
          this.fxDust.explode(6, p.x, b.bottom);
          F.Sound.land();
        }
        this.coyote = PHYS.coyote;
        this.canDouble = true;
        this.jumpCut = false;
        this.bounced = false;
      } else {
        this.coyote -= dt;
        this.airVy = b.velocity.y;
      }
      this.wasOnGround = onGround;
      this.buffer = jumpPressed ? PHYS.buffer : Math.max(0, this.buffer - dt);

      // Laufen
      const dir = (right ? 1 : 0) - (left ? 1 : 0);
      let vx = b.velocity.x;
      if (this.knock > 0) {
        this.knock -= dt;
      } else {
        const acc = dir ? (onGround ? PHYS.accGround : PHYS.accAir) : (onGround ? PHYS.decGround : PHYS.accAir * 0.4);
        vx = approach(vx, dir * PHYS.run, acc * dt);
      }

      // Springen
      let vy = b.velocity.y;
      if (this.buffer > 0 && this.coyote > 0) {
        vy = -PHYS.jump;
        this.buffer = 0;
        this.coyote = 0;
        this.jumpTime = this.elapsed;
        F.Sound.jump();
        this.fxDust.explode(4, p.x, b.bottom);
      } else if (jumpPressed && !onGround && this.coyote <= 0 && this.canDouble) {
        this.canDouble = false;
        if (this.light >= LIGHT.doubleJump) {
          vy = -PHYS.jump2;
          this.jumpTime = this.elapsed;
          this.light -= LIGHT.doubleJump;
          this.jumpCut = false;
          this.bounced = false;
          this.buffer = 0;
          F.Sound.doubleJump();
          this.fxBlue.explode(12, p.x - 8 * this.facing, p.y + 4);
        } else {
          F.Sound.fizzle();
          this.floatText(p.x, p.y - 30, 'Zu wenig Licht', '#ffb3c8');
        }
      }
      // Kurz drücken = kleiner Sprung (aber nicht kleiner als etwa zwei Kacheln)
      if (!jumpHeld && vy < -200 && !this.jumpCut && !this.bounced && this.elapsed - this.jumpTime > PHYS.minJump) {
        vy *= 0.5;
        this.jumpCut = true;
      }
      if (vy > PHYS.maxFall) vy = PHYS.maxFall;
      // Gleiten: Sprungtaste im Fallen gehalten
      const gliding = !onGround && jumpHeld && vy > PHYS.glideFall && this.knock <= 0;
      if (gliding) {
        vy = PHYS.glideFall;
        this.airVy = vy;
        if (Math.random() < dt * 18) this.fxBlue.explode(1, p.x - 10 * this.facing, p.y);
      }
      if (vy < 0 && this.ride) { this.ride = null; b.setAllowGravity(true); }
      b.setVelocity(vx, vy);

      if (dir && this.knock <= 0) {
        this.facing = dir;
        p.setFlipX(dir < 0);
      }
      const anim = !onGround ? 'fly' : Math.abs(vx) > 25 ? 'run' : 'idle';
      if (p.anims.currentAnim.key !== anim) p.play(anim);
    }

    checkContacts() {
      const b = this.player.body;
      const pr = { x: b.x, y: b.y, w: b.width, h: b.height };

      for (const it of this.items) {
        if (!it.taken && overlap(pr, { x: it.x - 12, y: it.y - 12, w: 24, h: 24 })) this.collect(it);
      }
      for (const s of this.shrooms) {
        if (b.velocity.y >= 0 && b.bottom <= s.rect.y + 14 && overlap(pr, s.rect)) this.bounceOn(s);
      }
      for (const l of this.lanterns) {
        if (!l.lit && overlap(pr, l.rect)) this.lightLantern(l);
      }
      if (this.goal && overlap(pr, this.goal.rect)) {
        if (!this.boss || !this.boss.alive) { this.complete(); return; }
        if (this.elapsed - this.goalHint > 2) {
          this.goalHint = this.elapsed;
          this.floatText(this.goal.x, this.goal.rect.y, 'Erst den Schattenkauz besiegen', '#ffb3c8');
        }
      }
      for (const s of this.spiders) {
        if (!s.alive) continue;
        const sr = { x: s.x - 13, y: s.y - 11, w: 26, h: 24 };
        if (!overlap(pr, sr)) continue;
        if (b.velocity.y > 0 && b.bottom <= sr.y + 16) this.stomp(s);
        else this.hurt(s.x);
      }
      this.checkBoss(pr);

      for (const m of this.moths) {
        if (!m.alive) continue;
        const mr = { x: m.x - 14, y: m.y - 10, w: 28, h: 22 };
        if (!overlap(pr, mr)) continue;
        if (b.velocity.y > 0 && b.bottom <= mr.y + 16) this.stomp(m);
        else this.hurt(m.x);
      }
      for (const s of this.snails) {
        const sb = s.body;
        if (overlap(pr, { x: sb.x + 3, y: sb.y + 4, w: sb.width - 6, h: sb.height - 4 })) this.hurt(s.x);
      }
      for (const th of this.thorns) {
        if (overlap(pr, th.rect)) this.hurt(th.x);
      }
    }

    collect(it) {
      it.taken = true;
      this.lights = this.lights.filter(l => l !== it.light);
      this.tweens.killTweensOf([it.img, it.glow]);
      this.tweens.add({ targets: [it.img, it.glow], scale: '*=1.8', alpha: 0, duration: 220, onComplete: () => { it.img.destroy(); it.glow.destroy(); } });
      if (it.kind === 'orb') {
        this.combo = this.elapsed - this.lastOrb < 0.6 ? this.combo + 1 : 0;
        this.lastOrb = this.elapsed;
        this.orbs++;
        F.run.score += 10;
        this.light = Math.min(LIGHT.max, this.light + LIGHT.orb);
        F.Sound.orb(this.combo);
        this.fxSpark.explode(7, it.x, it.y);
      } else if (it.kind === 'big') {
        F.run.score += 50;
        this.light = Math.min(LIGHT.max, this.light + LIGHT.big);
        F.Sound.big();
        this.fxBlue.explode(18, it.x, it.y);
        this.floatText(it.x, it.y - 20, '+50 · Licht!', '#bfe8ff');
      } else {
        this.stars++;
        F.run.score += 100;
        F.Sound.star();
        this.fxStar.explode(26, it.x, it.y);
        this.floatText(it.x, it.y - 20, `+100 · Stern ${this.stars}/${this.starsTotal}`, '#ffe08a');
      }
    }

    bounceOn(s) {
      const b = this.player.body;
      b.setVelocityY(-PHYS.bounce);
      this.canDouble = true;
      this.bounced = true;
      this.jumpCut = false;
      this.coyote = 0;
      this.buffer = 0;
      s.img.setFrame(1);
      this.time.delayedCall(140, () => s.img.setFrame(0));
      this.tweens.add({ targets: s.glow, alpha: 0.9, duration: 120, yoyo: true });
      F.Sound.bounce();
      this.fxBlue.explode(14, s.x, s.rect.y + 6);
    }

    lightLantern(l) {
      l.lit = true;
      l.img.setFrame(1);
      l.light.r = 160;
      this.tweens.add({ targets: l.glow, alpha: 0.7, duration: 400 });
      this.tweens.add({ targets: l.glow, scale: 1.25, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      this.checkpoint = { x: l.x, y: l.bottom };
      this.light = Math.min(LIGHT.max, this.light + LIGHT.lantern);
      F.Sound.checkpoint();
      this.fxSpark.explode(16, l.x, l.bottom - 42);
      this.floatText(l.x, l.bottom - 74, 'Laterne an', '#ffd98a');
    }

    stomp(m) {
      m.alive = false;
      this.lights = this.lights.filter(l => l !== m.light);
      this.fxPoof.explode(18, m.x, m.y);
      if (m.thread) m.thread.destroy();
      this.tweens.add({ targets: m.img, scaleY: 0.2, alpha: 0, duration: 180, onComplete: () => m.img.destroy() });
      F.run.score += 25;
      this.floatText(m.x, m.y - 20, '+25');
      F.Sound.stomp();
      this.stompBounce();
    }

    stompBounce() {
      const held = this.keys.space.isDown || this.keys.up.isDown || this.keys.w.isDown || F.touch.jump;
      this.player.body.setVelocityY(held ? -PHYS.stompHigh : -PHYS.stomp);
      this.bounced = true;
      this.canDouble = true;
    }

    checkBoss(pr) {
      const o = this.boss, b = this.player.body;
      if (!o || !o.alive || o.safe > 0 || o.state === 'sleep') return;
      const r = { x: o.x - 24, y: o.y - 26, w: 48, h: 52 };
      if (!overlap(pr, r)) return;
      if (o.state !== 'stun') { this.hurt(o.x); return; }
      if (b.velocity.y <= 0 || b.bottom > r.y + 26) return;
      o.hp--;
      o.safe = 0.9;
      o.state = 'rise';
      F.Sound.stomp();
      this.fxStar.explode(22, o.x, o.y);
      this.cameras.main.shake(180, 0.007);
      this.stompBounce();
      if (o.hp > 0) {
        this.floatText(o.x, o.y - 40, o.hp === 1 ? 'Noch 1 Treffer!' : `Noch ${o.hp} Treffer`, '#ffe08a');
        return;
      }
      o.alive = false;
      this.lights = this.lights.filter(l => l !== o.light);
      this.fxPoof.explode(60, o.x, o.y);
      this.tweens.add({ targets: o.img, scale: 0.1, angle: 360, alpha: 0, duration: 900, onComplete: () => o.img.destroy() });
      F.run.score += 500;
      F.Sound.star();
      this.floatText(o.x, o.y - 40, '+500 · Der Schattenkauz flieht!', '#ffe08a');
    }

    updateSpiders(dt) {
      const p = this.player;
      for (const s of this.spiders) {
        if (!s.alive) continue;
        s.t -= dt;
        if (s.state === 'idle') {
          if (!this.attract && s.t <= 0 && Math.abs(p.x - s.x) < 90 && p.y > s.y0) s.state = 'drop';
        } else if (s.state === 'drop') {
          s.y = Math.min(s.y0 + 4 * T, s.y + 240 * dt);
          if (s.y >= s.y0 + 4 * T) { s.state = 'wait'; s.t = 0.7; }
        } else if (s.state === 'wait') {
          if (s.t <= 0) s.state = 'climb';
        } else {
          s.y = Math.max(s.y0, s.y - 70 * dt);
          if (s.y <= s.y0) { s.state = 'idle'; s.t = 0.6; }
        }
        s.img.setPosition(s.x, s.y).setFrame(s.state === 'drop' ? 1 : 0);
        s.thread.scaleY = Math.max(1, s.y - s.y0 + 6);
        s.light.y = s.y;
      }
    }

    updateBoss(dt, t) {
      const o = this.boss, p = this.player;
      if (!o || !o.alive) return;
      const rage = 3 - o.hp;
      const clampX = x => Math.max(o.min, Math.min(o.max, x));
      o.t -= dt;
      o.safe -= dt;
      if (o.state === 'sleep') {
        o.y = o.hoverY + Math.sin(t * 2) * 6;
        if (p.x > o.min) { o.state = 'hover'; o.t = 2.2; }
      } else if (o.state === 'hover') {
        o.x = approach(o.x, clampX(p.x), (110 + rage * 40) * dt);
        o.y = approach(o.y, o.hoverY + Math.sin(t * 4) * 10, 220 * dt);
        if (o.t <= 0 && p.x > o.min && p.x < o.max && !this.dying) { o.state = 'aim'; o.t = 0.65 - rage * 0.1; F.Sound.hoot(); }
      } else if (o.state === 'aim') {
        o.tx = clampX(p.x);
        if (o.t <= 0) o.state = 'swoop';
      } else if (o.state === 'swoop') {
        const dx = o.tx - o.x, dy = o.floor - 28 - o.y, d = Math.hypot(dx, dy), step = (330 + rage * 50) * dt;
        if (d <= step) { o.x = o.tx; o.y = o.floor - 28; o.state = 'stun'; o.t = 2.4 - rage * 0.35; this.fxDust.explode(12, o.x, o.floor); F.Sound.land(); }
        else { o.x += dx / d * step; o.y += dy / d * step; }
      } else if (o.state === 'stun') {
        if (o.t <= 0) o.state = 'rise';
      } else {
        o.y = approach(o.y, o.hoverY, 200 * dt);
        if (o.y === o.hoverY) { o.state = 'hover'; o.t = 1.8 - rage * 0.3; }
      }
      const shake = o.state === 'aim' ? Math.sin(t * 70) * 3 : 0;
      o.img.setPosition(o.x + shake, o.y)
        .setFrame(o.state === 'stun' ? 2 : Math.floor(t * (o.state === 'aim' ? 14 : 6)) % 2)
        .setAlpha(o.safe > 0 && Math.floor(t * 18) % 2 ? 0.4 : 1);
      o.light.x = o.x; o.light.y = o.y;
    }

    hurt(fromX) {
      if (this.invuln > 0 || this.dying || this.done) return;
      if (this.light < LIGHT.floor) { this.die(false); return; }
      const p = this.player;
      this.light = Math.max(0, this.light - LIGHT.hit);
      this.invuln = 1.4;
      this.knock = 0.25;
      const away = Math.sign(p.x - fromX) || -this.facing;
      if (this.ride) { this.ride = null; p.body.setAllowGravity(true); }
      p.body.setVelocity(away * 260, -330);
      this.bounced = true;
      F.Sound.hurt();
      this.cameras.main.shake(160, 0.006);
      this.fxSpark.explode(16, p.x, p.y);
      if (this.light < LIGHT.floor) this.floatText(p.x, p.y - 34, 'Vorsicht, kaum noch Licht!', '#ffb3c8');
    }

    die(fell) {
      if (this.dying) return;
      this.dying = true;
      F.Sound.die();
      const p = this.player;
      p.body.setVelocity(0, 0);
      p.body.enable = false;
      this.ride = null;
      p.anims.stop();
      if (!fell) {
        this.fxPoof.explode(20, p.x, p.y);
        this.tweens.add({ targets: p, y: p.y - 46, angle: 200, alpha: 0, duration: 900, ease: 'Quad.out' });
      }
      this.time.delayedCall(1100, () => {
        F.run.lives--;
        if (F.run.lives <= 0) F.UI.gameOver(this);
        else this.respawn();
      });
    }

    respawn() {
      const p = this.player, cp = this.checkpoint;
      p.body.enable = true;
      p.body.reset(cp.x, cp.y - 19);
      p.body.setAllowGravity(true);
      this.lastBottom = p.body.bottom;
      this.platforms.forEach(pl => { if (pl.crumble) this.restorePlatform(pl); });
      const o = this.boss;
      if (o && o.alive) { o.state = 'sleep'; o.x = o.x0; o.y = o.hoverY; }
      p.setAlpha(1).setAngle(0);
      p.play('idle');
      this.light = Math.max(this.light, 50);
      this.invuln = 1.2;
      this.knock = 0;
      this.canDouble = true;
      this.prevJump = true;
      this.jumpQueued = false;
      this.dying = false;
      this.fxSpark.explode(20, p.x, p.y);
    }

    complete() {
      if (this.done) return;
      this.done = true;
      const g = this.goal;
      g.img.setFrame(1);
      g.light.r = 280;
      this.tweens.add({ targets: g.glow, scale: 2.4, alpha: 0.9, duration: 700 });
      this.fxStar.explode(40, g.x, g.rect.y + 30);
      F.Sound.goal();

      const timeBonus = Math.max(0, Math.round((this.level.par - this.elapsed) * 5));
      const lightBonus = Math.round(this.light) * 2;
      F.run.score += timeBonus + lightBonus;
      const stats = {
        index: this.levelIndex, name: this.level.name,
        stars: this.stars, starsTotal: this.starsTotal,
        orbs: this.orbs, orbsTotal: this.orbsTotal,
        time: this.elapsed, timeBonus, lightBonus,
      };
      this.time.delayedCall(1400, () => F.UI.levelDone(stats));
    }

    updateEnemies(t, dt) {
      this.updateSpiders(dt);
      this.updateBoss(dt, t);
      for (const m of this.moths) {
        if (!m.alive) continue;
        const a = t * m.speed + m.phase;
        m.x = m.x0 + Math.sin(a) * m.range;
        m.y = m.y0 + Math.sin(t * 2.6 + m.phase) * 8;
        m.img.setPosition(m.x, m.y).setFlipX(Math.cos(a) < 0);
        m.light.x = m.x; m.light.y = m.y - 4;
      }
      for (const s of this.snails) {
        const b = s.body;
        if (b.blocked.left) s.dir = 1;
        else if (b.blocked.right) s.dir = -1;
        else if (b.blocked.down) {
          const fx = s.dir > 0 ? b.right + 2 : b.x - 2;
          const tile = this.layer.getTileAtWorldXY(fx, b.bottom + 4);
          if (!tile || !tile.collides) s.dir = -s.dir;
        }
        b.setVelocityX(s.dir * 42);
        s.setFlipX(s.dir < 0);
      }
    }

    updateVisuals(dt, t) {
      const p = this.player, cam = this.cameras.main;
      if (this.invuln > 0) {
        this.invuln -= dt;
        p.setAlpha(this.invuln > 0 && Math.floor(t * 18) % 2 ? 0.35 : 1);
      }
      const pulse = 1 + Math.sin(t * 6) * 0.05;
      this.glow.setPosition(p.x - 9 * this.facing, p.y + 5)
        .setScale((0.45 + this.light / 100 * 0.9) * pulse)
        .setAlpha(this.dying ? 0 : 0.55);

      this.far.tilePositionX = cam.scrollX * 0.15;
      this.near.tilePositionX = cam.scrollX * 0.35;

      for (const f of this.flies) {
        f.x += f.vx * dt;
        f.y += Math.sin(t * f.sp + f.ph) * 10 * dt;
        const x = ((f.x - cam.scrollX * f.depth) % F.view.w + F.view.w) % F.view.w;
        f.img.setPosition(x, f.y * F.view.h / H).setAlpha(0.15 + 0.75 * Math.abs(Math.sin(t * f.sp * 1.7 + f.ph)));
      }
    }

    drawDarkness(t) {
      const ctx = this.darkTex.context, cam = this.cameras.main;
      const sx = cam.scrollX, sy = cam.scrollY;
      const w = this.darkTex.width, h = this.darkTex.height;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgba(3, 4, 16, ${this.level.dark})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-out';
      const punch = (x, y, r) => {
        const X = (x - sx) / 2, Y = (y - sy) / 2, R = r / 2;
        if (X + R < 0 || X - R > w || Y + R < 0 || Y - R > h) return;
        const g = ctx.createRadialGradient(X, Y, 0, X, Y, R);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(0.4, 'rgba(0,0,0,0.88)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(X - R, Y - R, R * 2, R * 2);
      };
      if (!this.dying) {
        const p = this.player;
        punch(p.x, p.y, (120 + this.light * 3) * (1 + Math.sin(t * 9) * 0.025));
      }
      for (const l of this.lights) punch(l.x, l.y, l.r);
      this.darkTex.refresh();
    }

    floatText(x, y, str, color = '#fff6c0') {
      const t = this.add.text(x, y, str, {
        fontFamily: FONT, fontSize: '18px', fontStyle: 'bold', color, stroke: '#120a26', strokeThickness: 4,
      }).setOrigin(0.5).setDepth(120);
      this.tweens.add({ targets: t, y: y - 36, alpha: 0, duration: 1000, ease: 'Quad.out', onComplete: () => t.destroy() });
    }
  }

  // ========================================================== Oberfläche
  const $ = id => document.getElementById(id);
  const store = F.store;
  let game = null;

  const UI = F.UI = {
    state: 'start',
    sel: 0,
    last: {},

    // Wer früher das letzte Level geschafft hat, bekommt auch das nächste neue frei
    unlocked() { return Math.min(F.LEVELS.length, Math.max(1, +store.get('funke-level') || 1, this.starsBest().length + 1)); },
    times() { try { return JSON.parse(store.get('funke-times')) || []; } catch (e) { return []; } },
    best() { return +store.get('funke-best') || 0; },
    starsBest() { try { return JSON.parse(store.get('funke-stars')) || []; } catch (e) { return []; } },

    show(id) {
      ['startScreen', 'pauseScreen', 'doneScreen', 'overScreen'].forEach(s => $(s).classList.toggle('hidden', s !== id));
      $('touch').classList.toggle('off', id !== null);
      releaseTouch();
      F.Sound.music(id === null);
    },

    scene() { return game.scene.getScene('play'); },

    renderLevels() {
      const unlocked = this.unlocked(), sb = this.starsBest(), times = this.times();
      const box = $('levels');
      box.innerHTML = '';
      F.LEVELS.forEach((lv, i) => {
        const b = document.createElement('button');
        b.className = 'lvlBtn' + (i === this.sel ? ' sel' : '');
        b.disabled = i >= unlocked;
        const n = sb[i] || 0;
        b.innerHTML = `<b>${i + 1}</b><span>${lv.name}</span><small>${i >= unlocked ? '🔒' : '★'.repeat(n) + '☆'.repeat(3 - n)}</small>` +
          `<em>${times[i] ? '⏱ ' + fmtTime(times[i]) : '–'}</em>`;
        b.addEventListener('click', () => { this.sel = i; this.renderLevels(); });
        box.appendChild(b);
      });
    },

    showStart() {
      this.state = 'start';
      this.sel = this.unlocked() - 1;
      this.renderLevels();
      $('best').textContent = 'Rekord ' + this.best().toLocaleString('de-DE');
      this.show('startScreen');
      if (game && this.scene()) {
        if (game.scene.isPaused('play')) game.scene.resume('play');
        this.scene().scene.restart({ attract: true });
      }
    },

    startRun(level) {
      F.Sound.init();
      F.run = { level, score: 0, lives: 3 };
      this.play();
    },

    play() {
      this.state = 'play';
      this.show(null);
      if (game.scene.isPaused('play')) game.scene.resume('play');
      this.scene().scene.restart({ attract: false });
    },

    levelStarted(scene) {
      this.last = {};
      $('lvlName').textContent = `${scene.levelIndex + 1} · ${scene.level.name}`;
    },

    hud(scene) {
      const L = this.last;
      const score = F.run.score;
      if (L.score !== score) { L.score = score; $('score').textContent = score.toLocaleString('de-DE'); }
      const best = Math.max(this.best(), score);
      if (L.best !== best) { L.best = best; $('best').textContent = 'Rekord ' + best.toLocaleString('de-DE'); }
      const lives = F.run.lives;
      if (L.lives !== lives) { L.lives = lives; $('lives').textContent = '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, 3 - lives)); }
      const st = `${scene.stars}/${scene.starsTotal}`;
      if (L.stars !== st) { L.stars = st; $('stars').textContent = '★'.repeat(scene.stars) + '☆'.repeat(scene.starsTotal - scene.stars); }
      const light = Math.round(scene.light);
      if (L.light !== light) {
        L.light = light;
        $('lightFill').style.width = light + '%';
        $('lightBox').classList.toggle('low', light < LIGHT.floor);
      }
    },

    saveBest() {
      const best = this.best();
      if (F.run.score > best) { store.set('funke-best', F.run.score); return true; }
      return false;
    },

    levelDone(s) {
      this.state = 'done';
      const last = s.index === F.LEVELS.length - 1;
      store.set('funke-level', Math.max(this.unlocked(), Math.min(F.LEVELS.length, s.index + 2)));
      const sb = this.starsBest();
      sb[s.index] = Math.max(sb[s.index] || 0, s.stars);
      store.set('funke-stars', JSON.stringify(sb));
      const record = this.saveBest();

      $('doneTitle').textContent = last ? 'DER WALD LEUCHTET!' : 'GESCHAFFT!';
      $('doneLevel').textContent = last ? 'Du hast alle Level geschafft.' : s.name;
      $('doneStars').textContent = '★'.repeat(s.stars) + '☆'.repeat(s.starsTotal - s.stars);
      const times = this.times();
      const before = times[s.index];
      const fastest = !before || s.time < before;
      if (fastest) { times[s.index] = Math.round(s.time * 10) / 10; store.set('funke-times', JSON.stringify(times)); }
      $('doneStats').innerHTML = [
        ['Lichtpunkte', `${s.orbs} von ${s.orbsTotal}`],
        ['Zeit', fmtTime(s.time)],
        ['Bestzeit', fastest ? 'Neu!' : fmtTime(before)],
        ['Zeitbonus', '+' + s.timeBonus],
        ['Lichtbonus', '+' + s.lightBonus],
        ['Punkte', F.run.score.toLocaleString('de-DE') + (record ? ' · Rekord!' : '')],
      ].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('');
      $('nextBtn').textContent = last ? 'Nochmal von vorn' : 'Weiter';
      $('doneMenu').classList.toggle('hidden', !last);
      this.doneLast = last;
      this.show('doneScreen');
      $('nextBtn').focus();
    },

    next() {
      if (this.doneLast) { this.startRun(0); return; }
      F.run.level++;
      this.play();
    },

    gameOver() {
      this.state = 'over';
      const record = this.saveBest();
      $('overMain').textContent = F.run.score.toLocaleString('de-DE') + ' Punkte';
      $('overSub').textContent = record ? 'Neuer Rekord!' : 'Rekord ' + this.best().toLocaleString('de-DE');
      this.show('overScreen');
      $('retryBtn').focus();
    },

    pause() {
      if (this.state !== 'play') return;
      this.state = 'pause';
      game.scene.pause('play');
      this.show('pauseScreen');
    },

    resume() {
      if (this.state !== 'pause') return;
      this.state = 'play';
      this.show(null);
      game.scene.resume('play');
    },

    setMusic(on) {
      F.Sound.setMusic(on);
      document.querySelectorAll('.musicBtn').forEach(b => { b.textContent = on ? '♪ Musik an' : '♪ Musik aus'; });
    },

    setSound(on) {
      F.Sound.set(on);
      $('soundBtn').textContent = on ? '🔊' : '🔈';
    },

    primary() {
      if (this.state === 'start') this.startRun(this.sel);
      else if (this.state === 'pause') this.resume();
      else if (this.state === 'done') this.next();
      else if (this.state === 'over') this.startRun(F.run.level);
    },
  };

  const fmtTime = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;

  // Spielfeld an das Fenster anpassen: am Rechner 16:9, auf Touchgeräten so groß wie möglich
  function layout() {
    const hud = $('hud'), wrap = document.querySelector('.wrap');
    const cs = getComputedStyle(wrap);
    const availW = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const fullH = wrap.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const portrait = window.innerHeight > window.innerWidth;
    hud.style.width = availW + 'px';
    const availH = fullH - hud.offsetHeight - 8 - (coarse && portrait ? $('touch').offsetHeight + 8 : 0);
    const clamp = (v, a, b) => Math.round(Math.max(a, Math.min(b, v)) / 2) * 2;
    let vw = W, vh = H;
    if (coarse && portrait) { vw = 480; vh = clamp(vw * availH / availW, H, 780); }
    else if (coarse) vw = clamp(H * availW / availH, 720, 1170);
    const scale = Math.max(0.2, Math.min(availW / vw, availH / vh));
    const w = vw * scale;
    $('stage').style.width = w + 'px';
    $('stage').style.height = vh * scale + 'px';
    hud.style.width = (coarse ? availW : Math.max(280, w)) + 'px';
    const changed = vw !== F.view.w || vh !== F.view.h;
    F.view = { w: vw, h: vh };
    if (!game || !game.isBooted) return;
    if (changed) {
      game.scale.setGameSize(vw, vh);
      const scene = UI.scene();
      if (scene && scene.sky) {
        scene.applyView();
        scene.cameras.main.setDeadzone(vw < 700 ? 40 : 140, 90);
        scene.drawDarkness(0);
      }
    }
    game.scale.refresh();
  }

  let releaseTouch = () => {};

  function bindTouch() {
    // Steuerkreuz: linke oder rechte Hälfte, Finger darf zwischen den Hälften gleiten
    const pad = $('tPad');
    const fromEvent = e => {
      const r = pad.getBoundingClientRect();
      const left = e.clientX < r.left + r.width / 2;
      F.touch.left = left; F.touch.right = !left;
      pad.dataset.dir = left ? 'l' : 'r';
    };
    const padOff = () => { F.touch.left = F.touch.right = false; pad.dataset.dir = ''; };
    pad.addEventListener('pointerdown', e => { e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (err) { /* egal */ } fromEvent(e); });
    pad.addEventListener('pointermove', e => { if (pad.hasPointerCapture && pad.hasPointerCapture(e.pointerId)) fromEvent(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => pad.addEventListener(ev, padOff));

    // Sprungtaste: gedrückt halten zum Gleiten, auch wenn der Finger etwas wegrutscht
    const jump = $('tJump');
    const fingers = new Set();
    const jOff = e => {
      fingers.delete(e.pointerId);
      if (!fingers.size) { F.touch.jump = false; jump.classList.remove('on'); }
    };
    jump.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { jump.setPointerCapture(e.pointerId); } catch (err) { /* egal */ }
      fingers.add(e.pointerId);
      F.touch.jump = true; F.touch.queued = true; jump.classList.add('on');
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => jump.addEventListener(ev, jOff));

    releaseTouch = () => {
      fingers.clear();
      padOff();
      F.touch.jump = F.touch.queued = false;
      jump.classList.remove('on');
    };
    ['tPad', 'tJump'].forEach(id => $(id).addEventListener('contextmenu', e => e.preventDefault()));
  }

  function bindUI() {
    $('startBtn').addEventListener('click', () => UI.startRun(UI.sel));
    $('resumeBtn').addEventListener('click', () => UI.resume());
    $('pauseMenu').addEventListener('click', () => UI.showStart());
    $('nextBtn').addEventListener('click', () => UI.next());
    $('doneMenu').addEventListener('click', () => UI.showStart());
    $('retryBtn').addEventListener('click', () => UI.startRun(F.run.level));
    $('overMenu').addEventListener('click', () => UI.showStart());
    $('pauseBtn').addEventListener('click', () => (UI.state === 'pause' ? UI.resume() : UI.pause()));
    $('soundBtn').addEventListener('click', () => UI.setSound(!F.Sound.on));
    $('pauseBtn').addEventListener('keydown', e => e.preventDefault());
    $('soundBtn').addEventListener('keydown', e => e.preventDefault());

    window.addEventListener('keydown', e => {
      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (UI.state === 'play') UI.pause(); else if (UI.state === 'pause') UI.resume();
      } else if (e.code === 'KeyN') {
        UI.setMusic(!F.Sound.musicOn);
      } else if (e.code === 'KeyM') {
        UI.setSound(!F.Sound.on);
      } else if (e.code === 'Enter' || e.code === 'NumpadEnter') {
        if (UI.state !== 'play') { e.preventDefault(); UI.primary(); }
      } else if (UI.state === 'start' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
        const n = UI.sel + (e.code === 'ArrowLeft' ? -1 : 1);
        if (n >= 0 && n < UI.unlocked()) { UI.sel = n; UI.renderLevels(); }
      }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) UI.pause(); });
    window.addEventListener('blur', () => UI.pause());
    window.addEventListener('resize', layout);
    window.addEventListener('orientationchange', () => setTimeout(layout, 250));
    if (window.visualViewport) window.visualViewport.addEventListener('resize', layout);
    document.querySelectorAll('.musicBtn').forEach(b => b.addEventListener('click', () => UI.setMusic(!F.Sound.musicOn)));
    // Nach Unterbrechungen (Anruf, App-Wechsel) den Ton beim nächsten Tippen wecken
    document.addEventListener('pointerdown', () => F.Sound.init(), true);
    // Kein Zwei-Finger-Zoom beim Spielen
    document.addEventListener('gesturestart', e => e.preventDefault());
    bindTouch();
  }

  function boot() {
    bindUI();
    UI.setSound(F.Sound.on);
    UI.setMusic(F.Sound.musicOn);
    UI.showStart();
    layout();
    game = new P.Game({
      type: P.AUTO,
      parent: 'stage',
      width: F.view.w,
      height: F.view.h,
      backgroundColor: '#080b26',
      render: { roundPixels: true },
      physics: { default: 'arcade', arcade: { gravity: { x: 0, y: PHYS.gravity }, debug: false } },
      scale: { mode: P.Scale.FIT, autoCenter: P.Scale.NO_CENTER },
      audio: { noAudio: true },
      banner: false,
      scene: [BootScene, PlayScene],
    });
    F.game = game;
    game.events.once('ready', layout);
  }

  // Schrift laden, damit die Texte im Spiel gleich richtig aussehen
  const fontReady = document.fonts && document.fonts.load
    ? Promise.race([document.fonts.load('700 19px "Baloo 2"'), new Promise(r => setTimeout(r, 1500))])
    : Promise.resolve();
  fontReady.catch(() => {}).then(boot);
})();
