# Spielesammlung

Eine Sammlung kleiner Browser-Spiele unter `games.elmarhepp.de`. Fast jedes Spiel ist eine einzelne HTML-Datei ohne Build-Schritt. Größere Spiele wie Funke liegen in einem eigenen Ordner, kommen aber ebenfalls ohne Build-Schritt aus. Ausnahmen sind Oliversum, Mein Planet, Frontier, Sonnensystem und Periodensystem: Sie werden in eigenen Repos entwickelt, hier liegt nur die fertige Kopie. Externe Dienste gibt es nicht: Schriften und Bibliotheken liegen in `games/vendor/`.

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
│   ├── blockfall.html       Blockfall
│   ├── ziegelbrecher.html   Ziegelbrecher
│   ├── vier-in-einer-reihe.html Vier in einer Reihe
│   ├── funke/               Funke (Jump & Run mit Phaser 4)
│   │   ├── index.html       Seite, Anzeige oben, Overlays, Touch-Steuerung
│   │   └── js/              levels.js (Level als Text), textures.js (Grafik), sound.js, game.js
│   ├── oliversum/           Oliversum (3D-Weltraum, fertiger Vite-Build aus dem Repo oliversum, nicht hier bearbeiten)
│   ├── benweltall/          Mein Planet (3D-Planet zu Fuß, Kopie aus dem Repo benweltall, nicht hier bearbeiten)
│   ├── elmos-sky/           Frontier (3D-Erkundung, fertiger Vite-Build aus dem Repo elmos-sky, nicht hier bearbeiten)
│   ├── sonnensystem/        Sonnensystem (3D-Simulation, fertiger Vite-Build aus dem Repo sonnensystem, nicht hier bearbeiten)
│   ├── periodensystem/      Periodensystem (3D, fertiger Vite-Build aus dem Repo periodensystem, nicht hier bearbeiten)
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
| Asteroiden-Abwehr | `games/asteroiden.html` | Pfeiltasten bewegen, Leertaste schießt, M schaltet den Sound an/aus, Enter startet |
| Fruchtfusion | `games/Fruchtfusion.html` | Maus, Touch oder Pfeiltasten zielen, Klick oder Leertaste lässt fallen, H parkt eine Frucht, A schaltet den Auto-Modus (Früchte fallen nach Countdown von selbst), P pausiert |
| Snake | `games/snake.html` | Pfeiltasten oder WASD, auf dem Handy wischen, P oder Leertaste pausiert, M schaltet den Sound an/aus |
| Blockfall | `games/blockfall.html` | ← → bewegen, ↑/X und Z/Y drehen, ↓ schneller, Leertaste fallen lassen, C parken, P Pause, M Sound; auf dem Handy wischen, tippen, schnippen oder Knöpfe. Modi: Klassik, Sprint (40 Reihen auf Zeit), Entspannt (kein Game Over), Fünfer (Teile aus fünf Blöcken) |
| Ziegelbrecher | `games/ziegelbrecher.html` | Maus oder ← →/A D bewegen, Klick/Leertaste schießt ab, P Pause, M Sound; auf dem Handy irgendwo wischen, Tippen schießt ab. 8 Level, Extras: B breiter, M mehr Bälle, L langsamer, F Feuerball, + Leben |
| Vier in einer Reihe | `games/vier-in-einer-reihe.html` | Klick/Tippen in eine Spalte, ← → wählen und Enter einwerfen, 1–7 direkt, Rücktaste nimmt zurück, N neues Spiel, M Sound. Gegen Computer (Leicht, Mittel, Schwer) oder zu zweit |
| Funke | `games/funke/index.html` | ← →/A D laufen, Leertaste/↑/W springen, in der Luft nochmal springen für den Doppelsprung (kostet Licht), P Pause, M Sound; auf dem Handy Steuerfeld und Sprungknopf. 3 Level, Laternen als Speicherpunkte, je 3 Sternsplitter pro Level |
| Oliversum | `games/oliversum/index.html` | Nur Tastatur oder Maus als Steuerknüppel, alle Tasten in den Einstellungen änderbar. Schweben: WASD bewegen, Shift/Strg hoch/runter, Q/E drehen. Leertaste Flug: Shift/Strg Schub, W/S nicken, A/D gieren, Q/E rollen. V Ganzkontrolle (WASDQE drehen, IJKLUO verschieben), Caps Lock hält Tasten fest, F bremst, N Notruf, Esc Pause. Kein Touch |
| Frontier | `games/elmos-sky/index.html` | W A S D gehen, Maus umsehen, Shift rennen, Leertaste springen, V Ansicht, Mausrad Kameraabstand, E ins Schiff ein- und aussteigen, F Scan-Puls, E halten analysieren, TAB Codex. Im Schiff: G starten und landen, W/S Schub, Maus lenkt, Leertaste/C steigen/sinken, A/D seitwärts, Q/E rollen, Shift Boost, X bremsen, L Landeautomatik, H künstlicher Horizont, N zweimal Notruf (zurück zur Absturzstelle); der Mond Pip ist anfliegbar und begehbar; im All Shift halten: Pulsantrieb zu Mira oder Pip, Esc Pause mit Einstellungen (Ton, Lautstärke, FPS, Planetengröße). Kein Touch |
| Mein Planet | `games/benweltall/index.html` | W/S laufen, A/D drehen, Shift rennen, Leertaste springen, V erste/dritte Person, Mausrad Kameraabstand, + − oder 1–4 Planetengröße. Kein Touch |
| Sonnensystem | `games/sonnensystem/index.html` | Ziehen dreht die Ansicht, Mausrad oder zwei Finger zoomen. Planet, Mond, Zwergplanet, Komet oder Raumsonde anklicken, in der Liste wählen oder suchen („/“) fliegt hin und öffnet den Steckbrief, unter „Weiter draußen“ auch zu Heliosphäre und Oortscher Wolke; die Monde stehen in der Liste unter ihrem Planeten. Esc führt zurück zur Übersicht. Unten Datum (wählbar, „Jetzt“ springt zu heute), Play/Pause, rückwärts, Tempo von Echtzeit bis zehn Jahre pro Sekunde und „Echte Drehung“ für die ungebremste Eigendrehung. Links der Maßstab: Schön, Echte Abstände, Echte Größen. Im Steckbrief „Losschicken“ für einen Lichtstrahl in echter Lichtgeschwindigkeit; „Ereignisse“ listet kommende Finsternisse und Planetenbegegnungen, ein Klick springt hin. „Tour“ fliegt in zehn Stationen von der Sonne bis Pluto; der Lautsprecherknopf schaltet Hintergrundklang und echte Aufnahmen von Raumsonden ein. Unter dem Maßstab springen Knöpfe zu Planeten, Oortscher Wolke, Nachbarsternen, Milchstraße und Lokaler Gruppe; ein Klick auf einen Stern- oder Galaxiennamen fliegt hin, „Sonne · Sie sind hier“ zurück zu den Nachbarsternen, „Milchstraße · Sie sind hier“ zurück zur Milchstraße. Im Steckbrief zeigt „Du auf …“ nach Geburtstag und Gewicht das eigene Alter und Gewicht dort; „Größe vergleichen“ stellt zwei Körper maßstabsgetreu nebeneinander. Maus, Touch und Tastatur |
| Periodensystem | `games/periodensystem/index.html` | Ziehen dreht die Ansicht, Mausrad oder zwei Finger zoomen. Element anklicken, suchen („/“) oder mit den Pfeiltasten wandern öffnet den Steckbrief mit Foto; Esc schließt. Unten das Layout (Klassisch, Lange Form, Spirale), unter „Zeige“ eine Eigenschaft als Säulen und eine sortierbare Tabelle. `#Au` in der Adresse öffnet Gold. Maus, Touch und Tastatur |

### Funke

Jump & Run mit [Phaser 4](https://phaser.io), eingebunden als `games/vendor/phaser-4.2.1-arcade.min.js`. Es gibt keine Bild- oder Tondateien: Grafiken werden beim Start in `js/textures.js` auf Canvas gezeichnet, Töne in `js/sound.js` mit der Web Audio API erzeugt. Deshalb startet auch Funke per Doppelklick auf die HTML-Datei.

- **Licht** ist das Kernelement: Lichtpunkte füllen es auf, der Doppelsprung kostet etwas. In den dunkleren Leveln verglimmt es langsam, aber nie unter 20. Je mehr Licht, desto größer der sichtbare Kreis um Funke. Ein Treffer kostet Licht; wer unter 20 getroffen wird, verliert ein Leben.
- **Level** stehen als Textzeilen in `js/levels.js`, die Zeichen sind dort oben erklärt. Ein Level besteht aus Abschnitten, die unten ausgerichtet aneinandergehängt werden. So lassen sich Abschnitte einzeln ändern, umstellen oder neu einfügen. Neue Level einfach an `F.LEVELS` anhängen. Einfacher Sprung: bis 3 Kacheln hoch und 4 weit, Doppelsprung: 5 hoch und 6 weit, Leuchtpilz: bis 9 hoch.

### Oliversum

3D-Weltraumspiel mit Three.js, entwickelt im Repo `oliversum` (TypeScript, Vite, Tests). In `games/oliversum/` liegt nur das gebaute Ergebnis, mit relativen Pfaden und ohne Zugriff auf fremde Server. Aktualisieren:

```bash
cd ../oliversum && npm run to-games   # baut und ersetzt games/oliversum/ komplett
```

Danach hier committen (in der Nachricht den Commit von oliversum nennen) und deployen.

### Mein Planet

3D-Planet mit Three.js r128, entwickelt im Repo `benweltall` (eine HTML-Datei ohne Build-Schritt, Ausbau zu mehreren Planeten geplant). In `games/benweltall/` liegt nur die Kopie, Three.js liegt als `games/vendor/three-r128.min.js` daneben. Aktualisieren:

```bash
cd ../benweltall && ./scripts/to-games.sh   # kopiert index.html (Pfade umgeschrieben), Three.js und Favicon
```

Danach hier committen (in der Nachricht den Commit von benweltall nennen) und deployen.

### Frontier

3D-Erkundungsspiel mit Three.js (Arbeitstitel), entwickelt im Repo `elmos-sky` (TypeScript, Vite, Tests). In `games/elmos-sky/` liegt nur das gebaute Ergebnis, mit relativen Pfaden und ohne Zugriff auf fremde Server. Das Gelände entsteht in Web Workern. Aktualisieren:

```bash
cd ../elmos-sky && npm run to-games   # baut und ersetzt games/elmos-sky/ komplett
```

Danach hier committen (in der Nachricht den Commit von elmos-sky nennen) und deployen.

### Sonnensystem

Interaktive 3D-Simulation der acht Planeten, Plutos, von 22 Monden, von Ceres, Vesta, Eris, Haumea, Makemake und rund 33.000 Körpern im Asteroiden- und Kuipergürtel, Komet Halley mit Schweif, der Heliosphäre mit Voyager 1 und 2, der Oortschen Wolke und dem hypothetischen Planeten Neun, dazu eine Erde mit Tag- und Nachtseite, Stadtlichtern und Wolken, eine brodelnde Sonne mit Korona und Schatten am Saturnring, ein Lichtstrahl in echter Lichtgeschwindigkeit und eine Liste kommender Finsternisse, Transits, Konjunktionen und Planetenparaden, eine geführte Tour, echte Klänge von Raumsonden, die 981 Nachbarsterne bis 50 Lichtjahre und ein Modell der Milchstraße nach Messungen (Spiralarme nach Reid u. a. 2019, ausdrücklich kein Foto) und die Lokale Gruppe mit 95 Galaxien nach dem Katalog von McConnachie 2012, dazu das eigene Alter und Gewicht auf anderen Welten und ein Größenvergleich zweier Körper, mit Daten aus dem NASA Planetary Fact Sheet und der JPL Small-Body Database und echten Positionen aus astronomy-engine, entwickelt im Repo `sonnensystem` (React, Three.js über React Three Fiber, TypeScript, Vite, Tests). In `games/sonnensystem/` liegt nur das gebaute Ergebnis, mit relativen Pfaden und ohne Zugriff auf fremde Server. Die Texturen (Solar System Scope, CC BY 4.0; Pluto, Charon: NASA/JHUAPL/SwRI; Monde: NASA/USGS, gemeinfrei; Ceres, Vesta: NASA/Dawn), die Klänge (NASA/University of Iowa, CC BY) die Sterne (HYG-Datenbank, CC BY-SA 4.0) und der Galaxienkatalog (McConnachie 2012) liegen mit im Build, die Namensnennung steht im Spiel. Aktualisieren:

```bash
cd ../sonnensystem && npm run to-games   # prüft, baut und ersetzt games/sonnensystem/ komplett
```

Danach hier committen (in der Nachricht den Commit von sonnensystem nennen) und deployen.

### Periodensystem

Interaktives Periodensystem in 3D mit allen 118 Elementen, drei Layouts (klassisch, lange Form, Spirale) und neun Eigenschaften als Säulenlandschaft, mit Daten aus dem PubChem Periodic Table (NIH) und Fotos von Wikimedia Commons, entwickelt im Repo `periodensystem` (React, Three.js über React Three Fiber, TypeScript, Vite, Tests). In `games/periodensystem/` liegt nur das gebaute Ergebnis, mit relativen Pfaden und ohne Zugriff auf fremde Server. Die Fotos liegen mit im Build; Urheber und Lizenz stehen je Foto im Spiel. Aktualisieren:

```bash
cd ../periodensystem && npm run to-games   # prüft, baut und ersetzt games/periodensystem/ komplett
```

Danach hier committen (in der Nachricht den Commit von periodensystem nennen) und deployen.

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
5. Speichert das Spiel etwas im `localStorage`, den Schlüssel in `datenschutz.html` ergänzen.
6. Das Spiel in die Tabelle oben in dieser README eintragen.

## Impressum und Datenschutz

Es gelten die Regeln aus `platform/NEUE-APP.md`, Abschnitt 3:

- Das Impressum steht nur zentral unter `https://elmarhepp.de/impressum` und wird **absolut** verlinkt. In diesem Repo steht keine Anschrift.
- `datenschutz.html` beschreibt nur, was die Spielesammlung selbst tut: kein Konto, keine Reichweitenmessung, nur `localStorage` für Rekorde und Einstellungen. Für alles andere verweist die Seite auf `https://elmarhepp.de/datenschutz`.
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
