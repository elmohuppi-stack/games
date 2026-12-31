// Funke – Töne, erzeugt mit der Web Audio API (keine Audiodateien)

(() => {
  'use strict';
  const F = window.Funke = window.Funke || {};

  F.store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignorieren */ } },
  };

  let actx = null;
  let on = F.store.get('funke-sound') !== 'off';

  function init() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* kein Ton */ } }
    if (actx && actx.state !== 'running') actx.resume();
  }

  function tone(freq, dur, opt = {}) {
    if (!on || !actx) return;
    const { type = 'sine', vol = 0.12, slide = 0, delay = 0 } = opt;
    const t = actx.currentTime + delay;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }

  function noise(dur, vol = 0.1, freq = 800) {
    if (!on || !actx) return;
    const len = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
    src.buffer = buf; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    src.connect(f).connect(g).connect(actx.destination);
    src.start();
  }

  const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319];

  // Ruhige Hintergrundmusik: weiche Akkorde und einzelne Glockentöne
  let musicOn = F.store.get('funke-music') !== 'off';
  let wanted = false, timer = null, bus = null, nextAt = 0, bar = 0;
  const CHORDS = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]];
  const BELLS = [523.3, 587.3, 659.3, 784, 880, 1046.5];
  const BAR = 4.8;

  function voice(freq, at, dur, vol, attack, type) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vol, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g).connect(bus);
    o.start(at); o.stop(at + dur + 0.05);
  }
  function schedule() {
    if (!actx || actx.state !== 'running') return;
    if (nextAt < actx.currentTime) nextAt = actx.currentTime + 0.05;
    while (nextAt < actx.currentTime + 1) {
      const chord = CHORDS[bar % CHORDS.length];
      chord.forEach(f => voice(f, nextAt, BAR + 1.2, 0.018, 1.6, 'sine'));
      voice(chord[0] / 2, nextAt, BAR, 0.03, 0.8, 'triangle');
      [1.2, 2.4, 3.6].forEach((d, i) => {
        if (Math.random() < 0.55) voice(BELLS[(bar * 3 + i * 2 + (Math.random() * 3 | 0)) % BELLS.length], nextAt + d, 1.6, 0.022, 0.02, 'sine');
      });
      nextAt += BAR;
      bar++;
    }
  }
  function syncMusic() {
    const play = wanted && on && musicOn && !!actx;
    if (play && !timer) {
      bus = actx.createGain();
      bus.connect(actx.destination);
      nextAt = 0;
      schedule();
      timer = setInterval(schedule, 250);
    } else if (!play && timer) {
      clearInterval(timer);
      timer = null;
      const old = bus, t = actx.currentTime;
      old.gain.setValueAtTime(1, t);
      old.gain.linearRampToValueAtTime(0, t + 0.15);
      setTimeout(() => old.disconnect(), 300);
    }
  }

  F.Sound = {
    get musicOn() { return musicOn; },
    setMusic(v) { musicOn = v; F.store.set('funke-music', v ? 'on' : 'off'); if (v) init(); syncMusic(); },
    music(play) { wanted = play; syncMusic(); },
    init,
    get on() { return on; },
    set(v) { on = v; F.store.set('funke-sound', v ? 'on' : 'off'); if (v) init(); syncMusic(); },
    jump() { tone(330, 0.14, { type: 'triangle', vol: 0.1, slide: 280 }); },
    doubleJump() { tone(620, 0.16, { type: 'sine', vol: 0.09, slide: 500 }); tone(930, 0.12, { vol: 0.05, delay: 0.04, slide: 400 }); },
    fizzle() { noise(0.12, 0.06, 1500); },
    orb(combo) { const n = NOTES[Math.min(combo, NOTES.length - 1)]; tone(n * 2, 0.12, { vol: 0.07 }); tone(n * 3, 0.08, { vol: 0.03, delay: 0.02 }); },
    big() { [0, 2, 4, 7].forEach((k, i) => tone(NOTES[k] * 1.5, 0.22, { vol: 0.07, delay: i * 0.05 })); },
    star() { [0, 2, 4, 5, 7].forEach((k, i) => tone(NOTES[k] * 2, 0.25, { type: 'triangle', vol: 0.08, delay: i * 0.06 })); },
    bounce() { tone(180, 0.3, { type: 'sine', vol: 0.16, slide: 600 }); },
    stomp() { tone(260, 0.12, { type: 'square', vol: 0.05, slide: -160 }); noise(0.1, 0.07, 1200); },
    hurt() { tone(300, 0.25, { type: 'sawtooth', vol: 0.07, slide: -200 }); },
    die() { [0, 1, 2, 3].forEach(i => tone(440 - i * 70, 0.18, { type: 'triangle', vol: 0.09, delay: i * 0.12 })); },
    checkpoint() { tone(784, 0.3, { vol: 0.08 }); tone(1175, 0.4, { vol: 0.06, delay: 0.1 }); },
    goal() { [0, 2, 4, 7, 4, 7].forEach((k, i) => tone(NOTES[k], 0.3, { type: 'triangle', vol: 0.09, delay: i * 0.11 })); },
    land() { noise(0.06, 0.04, 500); },
    crumble() { noise(0.2, 0.07, 700); },
    hoot() { tone(392, 0.2, { vol: 0.1, slide: -60 }); tone(330, 0.35, { vol: 0.1, delay: 0.22, slide: -80 }); },
  };
})();
