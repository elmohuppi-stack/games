# Spielesammlung

Eine Sammlung kleiner Browser-Spiele unter `games.elmarhepp.de`. Jedes Spiel ist eine einzelne HTML-Datei ohne Build-Schritt. Externe Dienste gibt es nicht: Schriften und Bibliotheken liegen in `games/vendor/`.

## Starten

`index.html` im Browser öffnen. Die Übersichtsseite zeigt alle Spiele als Kacheln, ein Klick startet das jeweilige Spiel.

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
│   ├── icons/               Favicons der Spiele
│   └── vendor/              lokal ausgelieferte Schrift (Baloo 2) und matter.js 0.19.0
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
