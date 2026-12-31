// Kampagnen-Level für Snake. Feld: 20×20. Läuft im Browser und in Node.
(root => {
  // Wände: [x, y, Breite, Höhe]; Portale: [[ax, ay], [bx, by]];
  // Wächter: pendeln von (x, y) um bis zu "range" Felder in Richtung (dx, dy).
  const LEVELS = [
    { name: 'Wiese', hint: 'Friss die Früchte. Schnelle Folgen bringen Kombo-Punkte.',
      goal: 5, speed: 175, start: [5, 10, 1, 0] },

    { name: 'Gartenzaun', hint: 'Die Zäune sind hart.',
      goal: 6, speed: 170, start: [5, 10, 1, 0],
      walls: [[4, 5, 12, 1], [4, 14, 12, 1]] },

    { name: 'Vier Pfosten', hint: 'Power-ups: ⏳ Zeitlupe, 👻 Geist, ✂ Schrumpfen, 🧲 Magnet.',
      goal: 7, speed: 165, start: [7, 10, 1, 0], powers: true,
      walls: [[4, 4, 3, 3], [13, 4, 3, 3], [4, 13, 3, 3], [13, 13, 3, 3]] },

    { name: 'Kreuzung', hint: 'Vier Viertel, vier Durchgänge.',
      goal: 7, speed: 162, start: [2, 4, 1, 0], powers: true,
      walls: [[10, 0, 1, 3], [10, 6, 1, 8], [10, 17, 1, 3], [0, 10, 3, 1], [6, 10, 4, 1], [11, 10, 3, 1], [17, 10, 3, 1]] },

    { name: 'Portale', hint: 'Gleiche Farbe, gleiches Tor: Wer hineinfährt, kommt drüben heraus.',
      goal: 8, speed: 160, start: [2, 10, 1, 0], powers: true,
      walls: [[10, 0, 1, 20]],
      portals: [[[6, 5], [14, 5]], [[6, 15], [14, 15]]] },

    { name: 'Offene Grenze', hint: 'Hier ist der Rand offen: rechts raus, links rein.',
      goal: 8, speed: 155, start: [3, 2, 1, 0], wrap: true, powers: true,
      walls: [[5, 5, 1, 10], [14, 5, 1, 10], [8, 9, 4, 2]] },

    { name: 'Wächter', hint: 'Die roten Blöcke wandern. Nicht hineinfahren!',
      goal: 8, speed: 158, start: [3, 10, 1, 0], powers: true,
      movers: [
        { x: 3, y: 5, dx: 1, dy: 0, range: 13, every: 3 },
        { x: 16, y: 14, dx: -1, dy: 0, range: 13, every: 3 },
      ] },

    { name: 'Kammern', hint: 'Eng in den Türen, ruhig bleiben.',
      goal: 9, speed: 155, start: [2, 3, 1, 0], powers: true,
      walls: [[9, 0, 2, 4], [9, 7, 2, 6], [9, 16, 2, 4], [0, 9, 3, 2], [6, 9, 3, 2], [11, 9, 3, 2], [17, 9, 3, 2]] },

    { name: 'Giftgarten', hint: 'Lila Früchte sind giftig: Punkte weg und ein Fruchtziel zurück.',
      goal: 9, speed: 152, start: [2, 10, 1, 0], powers: true, poison: true,
      walls: [[9, 8, 2, 4]],
      movers: [
        { x: 4, y: 3, dx: 0, dy: 1, range: 13, every: 3 },
        { x: 15, y: 16, dx: 0, dy: -1, range: 13, every: 3 },
        { x: 7, y: 4, dx: 1, dy: 0, range: 5, every: 2 },
        { x: 12, y: 15, dx: -1, dy: 0, range: 5, every: 2 },
      ] },

    { name: 'Doppelportal', hint: 'Zwei Hälften, zwei Wege. Merk dir die Farben.',
      goal: 10, speed: 150, start: [2, 4, 1, 0], powers: true, poison: true,
      walls: [[9, 0, 2, 20], [0, 9, 4, 1], [6, 9, 3, 1], [11, 9, 3, 1], [16, 9, 4, 1]],
      portals: [[[6, 3], [13, 16]], [[6, 16], [13, 3]]] },

    { name: 'Kammgang', hint: 'Lange Bahnen. Schrumpfen ist hier Gold wert.',
      goal: 10, speed: 150, start: [2, 1, 1, 0], powers: true, poison: true, detour: 0.6,
      walls: [[0, 4, 15, 1], [5, 9, 15, 1], [0, 14, 15, 1]] },

    { name: 'Rivale', hint: 'Eine zweite Schlange will deine Früchte. Meide ihren Körper.',
      goal: 8, speed: 158, start: [3, 10, 1, 0], powers: true,
      walls: [[5, 5, 2, 2], [13, 5, 2, 2], [5, 13, 2, 2], [13, 13, 2, 2]],
      enemy: { x: 16, y: 2, every: 2 } },

    { name: 'Revier', hint: 'Der Rivale kennt sich hier aus.',
      goal: 10, speed: 150, start: [2, 2, 1, 0], powers: true, poison: true,
      walls: [[4, 6, 5, 1], [11, 6, 5, 1], [4, 13, 5, 1], [11, 13, 5, 1], [9, 9, 2, 2]],
      enemy: { x: 17, y: 17, every: 2 } },

    { name: 'Sturm', hint: 'Offener Rand, Portale, Wächter und der Rivale.',
      goal: 11, speed: 148, start: [3, 2, 1, 0], powers: true, poison: true, wrap: true,
      walls: [[9, 4, 2, 4], [9, 12, 2, 4]],
      portals: [[[4, 10], [15, 10]]],
      movers: [
        { x: 2, y: 6, dx: 0, dy: 1, range: 8, every: 3 },
        { x: 17, y: 14, dx: 0, dy: -1, range: 8, every: 3 },
      ],
      enemy: { x: 16, y: 18, every: 2 } },

    { name: 'Finale', hint: 'Alles auf einmal. Viel Erfolg!',
      goal: 14, speed: 140, start: [2, 2, 1, 0], powers: true, poison: true,
      walls: [[9, 0, 2, 3], [9, 17, 2, 3], [0, 9, 3, 2], [17, 9, 3, 2], [6, 6, 3, 1], [11, 6, 3, 1], [6, 13, 3, 1], [11, 13, 3, 1], [6, 7, 1, 2], [13, 7, 1, 2], [6, 11, 1, 2], [13, 11, 1, 2]],
      portals: [[[3, 16], [16, 3]]],
      movers: [
        { x: 4, y: 4, dx: 1, dy: 0, range: 11, every: 3 },
        { x: 15, y: 15, dx: -1, dy: 0, range: 11, every: 3 },
      ],
      enemy: { x: 17, y: 18, every: 2 } },
  ];

  // Zeitgrenzen (Sekunden) für 3 bzw. 2 Sterne, aus Ziel und Tempo abgeleitet
  for (const l of LEVELS) {
    const extra = 1 + (l.walls ? 0.15 : 0) + (l.portals ? 0.15 : 0) + (l.movers ? 0.1 : 0) + (l.enemy ? 0.2 : 0) + (l.detour || 0);
    const par3 = Math.round(l.goal * 17 * l.speed / 1000 * extra / 5) * 5;
    l.par = [par3, Math.round(par3 * 1.6 / 5) * 5];
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = LEVELS;
  else root.SNAKE_LEVELS = LEVELS;
})(this);
