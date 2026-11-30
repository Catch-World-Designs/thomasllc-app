#!/usr/bin/env bash
# Take the website down for maintenance, and bring it back. Safe and reversible:
# it only creates or deletes one small file (maintenance.on). The database, uploads,
# code and settings are never touched, and no restart or rebuild is needed.
#
#   maintenance on         visitors see a "back shortly" page (HTTP 503); /admin still works
#   maintenance lockdown   same, but the admin area is blocked too
#   maintenance off        the site is back to normal
#   maintenance status     shows what the site is doing right now
#
# On the server, `deploy` installs a short `maintenance` command. Or run it directly:
#   bash /home/oaklbdes/thomasllc-app-github2-source/scripts/maintenance.sh on

APP_DIR="${APP_DIR:-/home/oaklbdes/thomasllc-app-github2-source}"
SITE="${SITE:-https://thomaseverettejrllc.com}"
FLAG="$APP_DIR/maintenance.on"

show() {
  code=$(curl -s -o /dev/null -m 30 -w "%{http_code}" "$SITE/")
  admin=$(curl -s -o /dev/null -m 30 -w "%{http_code}" "$SITE/admin/login")
  echo "Public site  : $code   (503 = maintenance page, 200 = normal)"
  echo "Admin login  : $admin   (200 = reachable)"
}

case "${1:-status}" in
  on)
    [ -d "$APP_DIR" ] || { echo "App folder not found: $APP_DIR"; exit 1; }
    date -u +"on since %Y-%m-%d %H:%M UTC" > "$FLAG"
    echo "Maintenance mode is ON. Visitors now see the 'back shortly' page."
    sleep 2; show
    ;;
  lockdown)
    [ -d "$APP_DIR" ] || { echo "App folder not found: $APP_DIR"; exit 1; }
    echo "lockdown $(date -u +%Y-%m-%dT%H:%MZ)" > "$FLAG"
    echo "Maintenance mode is ON (lockdown): the admin area is blocked too."
    sleep 2; show
    ;;
  off)
    rm -f "$FLAG"
    echo "Maintenance mode is OFF. The website is back to normal."
    sleep 2; show
    ;;
  status)
    if [ -f "$FLAG" ]; then echo "Flag file present: $(cat "$FLAG")"; else echo "Flag file absent: site is normal."; fi
    show
    ;;
  *)
    echo "Usage: maintenance on | lockdown | off | status"
    exit 1
    ;;
esac
