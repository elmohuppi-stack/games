# Spielesammlung

Eine Sammlung kleiner Browser-Spiele unter `games.elmarhepp.de`. Fast jedes Spiel ist eine einzelne HTML-Datei ohne Build-Schritt. Größere Spiele wie Funke liegen in einem eigenen Ordner, kommen aber ebenfalls ohne Build-Schritt aus. Ausnahmen sind Oliversum, Mein Planet und Frontier: Sie werden in eigenen Repos entwickelt, hier liegt nur die fertige Kopie. Externe Dienste gibt es nicht: Schriften und Bibliotheken liegen in `games/vendor/`.

Sonnensystem und Periodensystem sind nach `science.elmarhepp.de` umgezogen (Repo `science-and-fun`). Alte Links auf `games/sonnensystem/` und `games/periodensystem/` leitet `deploy/nginx-container.conf` dorthin weiter.

## Starten

`index.html` im Browser öffnen. Die Übersichtsseite zeigt alle Spiele als Kacheln oder als Liste. Oben lassen sie sich durchsuchen (Taste / springt ins Suchfeld), über die Kategorie-Chips filtern (mehrere Chips = alle müssen passen) und sortieren: Neueste zuerst (Vorgabe), Name, Zuletzt gespielt oder Älteste zuerst. Ansicht und Sortierung merkt sich der Browser. Ein Klick startet das jeweilige Spiel.

## Struktur

```
.
├── index.html               Übersichtsseite
├── datenschutz.html         Datenschutz der Spielesammlung (verweist auf die zentrale Erklärung)
├── games/
│   ├── asteroiden.html      Asteroiden-Abwehr
│   ├── Fruchtfusion.html    Fruchtfusion
│   ├── snake.html           Snake
│   ├── snake/               Snake: levels.js (Kampagne) und engine.js (Spiellogik)
│   ├── blockfall.html       Blockfall
│   ├── ziegelbrecher.html   Ziegelbrecher
│   ├── vier-in-einer-reihe.html Vier in einer Reihe
│   ├── funke/               Funke (Jump & Run mit Phaser 4)
│   │   ├── index.html       Seite, Anzeige oben, Overlays, Touch-Steuerung
│   │   └── js/              levels.js (Level als Text), textures.js (Grafik), sound.js, game.js
│   ├── benweltall/          Mein Planet (3D-Planet zu Fuß, Kopie aus dem Repo benweltall, nicht hier bearbeiten)
│   ├── voxel/               elmocraft: nur Route, Spiel lebt im Repo elmocraft (eigener Container voxel-web)
│   ├── icons/               Favicons der Spiele
│   └── vendor/              lokal ausgelieferte Schrift (Baloo 2), matter.js 0.19.0, Phaser 4.2.1 (nur Arcade-Physik) und Three.js r128 (für Mein Planet)
├── Dockerfile               nginx-Container, kopiert nur die auszuliefernden Dateien
├── docker-compose.yml       Service games-web, Port 127.0.0.1:3151
├── deploy.sh                Deploy auf den Server (git pull + docker compose)
└── deploy/
    ├── nginx-container.conf nginx im Container
    └── nginx-host-games.conf Vorlage für den Host-nginx
```

## Spiele

| Spiel | Datei | Steuerung |
|---|---|---|
| Asteroiden-Abwehr | `games/asteroiden.html` | Pfeiltasten oder WASD bewegen, Leertaste schießt, B oder X zündet eine Bombe, P/Esc Pause, M Sound, Enter startet; auf dem Handy mit dem Finger ziehen (Feuer automatisch), Bombe unten rechts. Wellen mit Endgegner alle 5 Wellen, Waffen Fächer, Laser und Raketen, Schild, UFOs, Kombo |
| Fruchtfusion | `games/Fruchtfusion.html` | Maus, Touch oder Pfeiltasten zielen, Klick oder Leertaste lässt fallen, H parkt eine Frucht, A Auto-Modus, P Pause, S schüttelt, E entfernt eine Frucht (Esc bricht ab). Tagesziele und Leiste mit der Fruchtfolge |
| Snake | `games/snake.html` (+ `games/snake/`) | Pfeiltasten oder WASD, P oder Leertaste pausiert, Esc Pause bzw. Menü, M Sound; auf dem Handy wischen oder Steuerkreuz. Kampagne mit 15 Leveln und Sternen, Klassik, Endlos, Zeitjagd; Power-ups, Giftfrucht, Kombo, Rivalenschlange |
| Blockfall | `games/blockfall.html` | ← → bewegen, ↑/X und Z/Y drehen, ↓ schneller, Leertaste fallen lassen, C parken, P Pause, M Sound; auf dem Handy wischen, tippen, schnippen oder Knöpfe. Modi: Klassik, Sprint (40 Reihen auf Zeit), Entspannt (kein Game Over), Fünfer (Teile aus fünf Blöcken), Ultra (2 Minuten), Aufstieg (Reihen wachsen von unten nach). Kombo-, Back-to-Back- und T-Spin-Wertung, wählbare Startstufe |
| Ziegelbrecher | `games/ziegelbrecher.html` | Maus oder ← →/A D bewegen, Klick/Leertaste schießt ab, P Pause, M Sound; auf dem Handy irgendwo wischen, Tippen schießt ab. 24 Level mit Auswahl und Sternen, 3 Bosse, Spreng-, Wander- und Nachwachssteine. Extras: breiter, mehr Bälle, langsamer, Feuerball, Leben, Laser, Fangschläger; schlechte: schmal, Tempo |
| Vier in einer Reihe | `games/vier-in-einer-reihe.html` | Klick/Tippen in eine Spalte, ← → wählen und Enter einwerfen, 1–9 direkt, P zieht in PopOut einen Stein heraus, T Tipp, Rücktaste nimmt zurück, N neues Spiel, M Sound. Gegen Computer (Leicht, Mittel, Schwer, Meister) oder zu zweit; Varianten 7×6, 9×7 und PopOut; Best of 5 |
| Funke | `games/funke/index.html` | ← →/A D laufen, Leertaste/↑/W springen, in der Luft nochmal für den Doppelsprung (kostet Licht), Sprung halten zum Gleiten, P Pause, M Sound, N Musik; auf dem Handy Steuerfeld und Sprungknopf. 6 Level mit Bestzeiten, bewegliche und bröckelnde Plattformen, Boss, Laternen als Speicherpunkte, je 3 Sternsplitter pro Level |
| Oliversum | `games/oliversum/index.html` | Nur Tastatur oder Maus als Steuerknüppel, alle Tasten in den Einstellungen änderbar. Schweben: WASD bewegen, Shift/Strg hoch/runter, Q/E drehen. Leertaste Flug: Shift/Strg Schub, W/S nicken, A/D gieren, Q/E rollen. V Ganzkontrolle (WASDQE drehen, IJKLUO verschieben), Caps Lock hält Tasten fest, F bremst, N Notruf, Esc Pause. Kein Touch |
| Frontier | `games/elmos-sky/index.html` | W A S D gehen, Maus umsehen, Shift rennen, Leertaste springen, V Ansicht, Mausrad Kameraabstand, E ins Schiff ein- und aussteigen, F Scan-Puls, E halten analysieren, TAB Codex. Im Schiff: G starten und landen, W/S Schub, Maus lenkt, Leertaste/C steigen/sinken, A/D seitwärts, Q/E rollen, Shift Boost, X bremsen, L Landeautomatik, H künstlicher Horizont, N zweimal Notruf (zurück zur Absturzstelle); der Mond Pip ist anfliegbar und begehbar; im All T wählt ein Ziel, M zeigt die Systemkarte, Shift halten: Pulsantrieb zum Ziel (auch zu Esse, Dorn und Glas), Esc Pause mit Einstellungen (Ton, Lautstärke, FPS, Planetengröße). Auf dem Handy Stick und Knöpfe |
| Mein Planet | `games/benweltall/index.html` | W/S laufen, A/D drehen, Shift rennen, Leertaste springen, V erste/dritte Person, Mausrad Kameraabstand, + − oder 1–4 Planetengröße. Kein Touch |
| Elmocraft | `games/voxel/index.html` | W A S D bewegen, Space springen, Shift rennen, C schleichen, Linke Maustaste (halten) abbauen, Rechte Maustaste platzieren bzw. Werkbank/Ofen/Truhe öffnen, E Inventar, 1–9 / Mausrad Hotbar, G Flugmodus, ESC Pause. Auf dem Handy Stick und Knöpfe |

Ritter Wackelhelm, Elmo-Gothic, Voxelverse, Pelagos, Die vergessene Expedition, Elmocraft und Frontier haben auf Touch-Geräten eine eingeblendete Steuerung (Stick, Wischen zum Umsehen, Knöpfe). Sie liegt je Spiel in dessen Repo unter `public/touch.js`.

### Funke

Jump & Run mit [Phaser 4](https://phaser.io), eingebunden als `games/vendor/phaser-4.2.1-arcade.min.js`. Es gibt keine Bild- oder Tondateien: Grafiken werden beim Start in `js/textures.js` auf Canvas gezeichnet, Töne in `js/sound.js` mit der Web Audio API erzeugt. Deshalb startet auch Funke per Doppelklick auf die HTML-Datei.

- **Licht** ist das Kernelement: Lichtpunkte füllen es auf, der Doppelsprung kostet etwas. In den dunkleren Leveln verglimmt es langsam, aber nie unter 20. Je mehr Licht, desto größer der sichtbare Kreis um Funke. Ein Treffer kostet Licht; wer unter 20 getroffen wird, verliert ein Leben.
- **Level** stehen als Textzeilen in `js/levels.js`, die Zeichen sind dort oben erklärt. Ein Level besteht aus Abschnitten, die unten ausgerichtet aneinandergehängt werden. So lassen sich Abschnitte einzeln ändern, umstellen oder neu einfügen. Neue Level einfach an `F.LEVELS` anhängen. Einfacher Sprung: bis 3 Kacheln hoch und 4 weit, Doppelsprung: 5 hoch und 6 weit, Leuchtpilz: bis 9 hoch.

### Oliversum

3D-Weltraumspiel mit Three.js, entwickelt und ausgerollt im eigenen Repo `oliversum` (TypeScript, Vite, Tests). Es liegt **nicht mehr in diesem Repo**: Der Server baut es in einem eigenen Container (`oliversum-web`, Port 3191), und der Host-nginx reicht `https://games.elmarhepp.de/games/oliversum/` dorthin weiter. Die Adresse ist dieselbe geblieben, damit die Spielstände im Browser erhalten bleiben. Ausrollen und Zurückrollen: im Repo `oliversum` (Push auf `master`, Rollback über *Actions → deploy → Run workflow*). Die Karte in `index.html` verweist weiter auf `games/oliversum/index.html`.

### Mein Planet

3D-Planet mit Three.js r128, entwickelt im Repo `benweltall` (eine HTML-Datei ohne Build-Schritt, Ausbau zu mehreren Planeten geplant). In `games/benweltall/` liegt nur die Kopie, Three.js liegt als `games/vendor/three-r128.min.js` daneben. Aktualisieren:

```bash
cd ../benweltall && ./scripts/to-games.sh   # kopiert index.html (Pfade umgeschrieben), Three.js und Favicon
```

Danach hier committen (in der Nachricht den Commit von benweltall nennen) und deployen.

### Frontier

3D-Erkundungsspiel mit Three.js (Arbeitstitel), entwickelt und ausgerollt im eigenen Repo `elmos-sky`. Wie Oliversum **nicht mehr in diesem Repo**: eigener Container (`elmos-sky-web`, Port 3181) hinter `https://games.elmarhepp.de/games/elmos-sky/`. Ausrollen und Zurückrollen im Repo `elmos-sky` (Push auf `main`, Rollback über *Actions → deploy → Run workflow*).

### Elmocraft

Prozedurale Voxel-Welt mit Three.js und eigener Voxel-Engine, entwickelt und ausgerollt im Repo `elmocraft` (TypeScript, Vite, Tests). Wie Oliversum und Frontier **nicht in diesem Repo**: eigener Container (`voxel-web`, Port aus `.env`) hinter `https://games.elmarhepp.de/games/voxel/`. Die Karte in `index.html` verweist auf `games/voxel/index.html`, die Route leitet der Host-nginx dorthin weiter. Ausrollen und Zurückrollen im Repo `elmocraft` (Push auf `main`, Rollback über *Actions → deploy → Run workflow*).

## Neues Spiel hinzufügen

1. Das Spiel als einzelne HTML-Datei in den Ordner `games/` legen.
2. In `index.html` einen Eintrag in die Liste `GAMES` schreiben:

   ```js
   {
     title: 'Mein Spiel',
     file: 'games/meinspiel.html',
     icon: '🧩',
     color: 'linear-gradient(135deg, #2a6b4b, #1b4a6b)',
     description: 'Kurze Beschreibung.',
     tags: ['Puzzle'],
   },
   ```

   Ein Eintrag ohne `file` erscheint als ausgegraute Kachel „Bald verfügbar“.
3. Auf dem Start- und dem Game-Over-Bildschirm den Rückweg und die Rechtslinks einbauen:

   ```html
   <a href="../index.html">← Alle Spiele</a>
   <a href="https://elmarhepp.de/impressum">Impressum</a> · <a href="../datenschutz.html">Datenschutz</a>
   ```

4. **Nichts von fremden Servern laden**, also kein Google Fonts und kein CDN. Schriften und Bibliotheken nach `games/vendor/` legen und relativ einbinden. Sonst geht bei jedem Aufruf die IP-Adresse an Dritte, und das müsste in der Datenschutzerklärung stehen.
5. Speichert das Spiel etwas im Browser (`localStorage`, `sessionStorage`, IndexedDB), den Schlüssel in `datenschutz.html` ergänzen.
6. Das Spiel in die Tabelle oben in dieser README eintragen.

## Impressum und Datenschutz

Es gelten die Regeln aus `platform/NEUE-APP.md`, Abschnitt 3:

- Das Impressum steht nur zentral unter `https://elmarhepp.de/impressum` und wird **absolut** verlinkt. In diesem Repo steht keine Anschrift.
- `datenschutz.html` beschreibt nur, was die Spielesammlung selbst tut: kein Konto, Reichweitenmessung mit dem eigenen umami, Browser-Speicher (`localStorage`, `sessionStorage`, IndexedDB) für Rekorde, Spielstände und Einstellungen. Für alles andere verweist die Seite auf `https://elmarhepp.de/datenschutz`.
- Beide Links sind von jeder Seite aus erreichbar: in der Fußzeile der Übersicht und auf den Start- und Game-Over-Bildschirmen der Spiele.

## Deployment

Standardweg für statische Apps auf **nuernberg-16gb** (wie `sari` und `london`, siehe `platform/DEPLOYMENT.md`):

| | |
|---|---|
| Slug | `games` |
| Domain | `games.elmarhepp.de` (Wildcard-DNS, kein Eintrag nötig) |
| Portblock | 3151 / 3152 (nur 3151 belegt; 3141 nutzt familienarchiv) |
| Server-Verzeichnis | `/var/www/games`, Git-Checkout dieses Repos |
| Container | `games-web`, `nginx:alpine`, `mem_limit: 64m`, Healthcheck |

### Redeploy

```bash
./deploy.sh main elmarhepp
```

Das Skript prüft, dass `/var/www/games` ein Git-Checkout mit dem richtigen `origin` ist, dann `git pull` und `docker compose up -d --build`.

### Erstaufsetzung (einmalig)

Reihenfolge nach `platform/NEUE-APP.md`, Abschnitt 4:

```bash
# 1. Repo auf dem Server auschecken
ssh elmarhepp 'git clone <repo-url> /var/www/games'

# 2. Container starten
ssh elmarhepp 'cd /var/www/games && docker compose up -d --build && docker ps --filter name=games-web'

# 3. Vhost anlegen (Inhalt aus deploy/nginx-host-games.conf), aktivieren, testen
ssh elmarhepp 'ln -s /etc/nginx/sites-available/games.conf /etc/nginx/sites-enabled/ && nginx -t && systemctl reload nginx'

# 4. Zertifikat
ssh elmarhepp 'certbot --nginx -d games.elmarhepp.de'
```

### Prüfung nach einem Deploy

```bash
curl -sI https://games.elmarhepp.de/ | head -1                  # 200
curl -sI https://games.elmarhepp.de/games/snake.html | head -1  # 200
curl -sI https://games.elmarhepp.de/README.md | head -1         # 404
curl -sI https://games.elmarhepp.de/Dockerfile | head -1        # 404
```

### Nach dem Livegang

- Portblock 3151/3152 in `platform/ARCHITEKTUR.md` (Abschnitt 5) eintragen und die App in `platform/DEPLOYMENT.md` aufnehmen (Übersichtstabelle und Deploy-Abschnitt).
- Eintrag in `home/projects.json`, Kategorie „Lernen & Spiel“.
- Abschaltfrage: Die App hat keine Daten und kein Ablaufdatum. Wird sie nicht mehr gebraucht, Container, Vhost, Zertifikat und `/var/www/games` entfernen.
