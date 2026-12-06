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
    if (actx && actx.state === 'suspended') actx.resume();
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

  F.Sound = {
    init,
    get on() { return on; },
    set(v) { on = v; F.store.set('funke-sound', v ? 'on' : 'off'); if (v) init(); },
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
  };
})();
