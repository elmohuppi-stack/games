# Spielesammlung – rein statisch, kein Build-Schritt. Muster wie sari/london.
# Kopiert wird nur, was ausgeliefert werden soll: README, Deploy-Dateien und
# Dockerfile landen so gar nicht erst im Webroot.
FROM nginx:alpine
COPY deploy/nginx-container.conf /etc/nginx/conf.d/default.conf
COPY index.html datenschutz.html favicon.svg /usr/share/nginx/html/
COPY games/ /usr/share/nginx/html/games/
HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=10s \
  CMD wget -q -O /dev/null http://127.0.0.1/index.html || exit 1
