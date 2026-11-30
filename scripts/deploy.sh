#!/usr/bin/env bash
# One-command deploy for the cPanel server (Namecheap, Node.js Selector / Passenger).
#
# First time (the script is not on the server yet):
#   cd /home/oaklbdes/thomasllc-app-github2-source && git checkout -- package.json package-lock.json && git pull origin main && bash scripts/deploy.sh
# Afterwards, from anywhere on the server, just type:
#   deploy
#
# It: resets files the server rewrites, pulls from GitHub, builds, restarts the app and
# checks the live site. It never touches .env, the database, storage/ or public/uploads.

APP_DIR="${APP_DIR:-/home/oaklbdes/thomasllc-app-github2-source}"
VENV="${VENV:-/home/oaklbdes/nodevenv/thomasllc-app-github2-source/20/bin/activate}"
SITE="${SITE:-https://thomaseverettejrllc.com}"
LOG=/tmp/deploy-build.log

fail() { echo; echo "DEPLOY FAILED: $1"; exit 1; }

echo "== 1/6 Node environment"
# shellcheck disable=SC1090
source "$VENV" || fail "could not activate the Node environment ($VENV)"
cd "$APP_DIR" || fail "app folder not found ($APP_DIR)"
echo "node $(node -v), npm $(npm -v)"

echo "== 2/6 Reset files the server rewrites"
git checkout -- package.json package-lock.json 2>/dev/null
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "Local changes found in tracked files (leaving them alone):"
  git status --short --untracked-files=no
fi

echo "== 3/6 Pull from GitHub"
git pull origin main || fail "git pull failed. If it mentions local changes, paste the message; do not discard anything."
echo "now at: $(git log --oneline -1)"

echo "== 4/6 Build (a few minutes)"
npx prisma generate > /dev/null 2>&1
if SKIP_BUILD_CHECKS=1 npm run build > "$LOG" 2>&1; then
  grep -E "Compiled" "$LOG" | head -1
else
  tail -30 "$LOG"
  fail "the build failed (full log: $LOG). The site keeps running the previous build."
fi

echo "== 5/6 Restart"
mkdir -p tmp && touch tmp/restart.txt && echo "restart signal sent (waiting for the app to come back)"
sleep 10

echo "== 6/6 Check the live site"
ok=1
for path in / /news /sitemap.xml /admin/login; do
  code=$(curl -s -o /dev/null -m 40 -w "%{http_code}" "$SITE$path")
  printf '%-14s %s\n' "$path" "$code"
  [ "$code" = "200" ] || ok=0
done
[ "$ok" = "1" ] || fail "a page did not return 200. Try again in a minute, or click Restart in cPanel > Setup Node.js App."

# Install the short `deploy` command once.
if ! grep -q "alias deploy=" "$HOME/.bashrc" 2>/dev/null; then
  echo "alias deploy='bash $APP_DIR/scripts/deploy.sh'" >> "$HOME/.bashrc"
  echo "Shortcut installed: next time just type  deploy  (open a new terminal first)."
fi

# Install the short `maintenance` command once (maintenance on | lockdown | off | status).
if ! grep -q "alias maintenance=" "$HOME/.bashrc" 2>/dev/null; then
  echo "alias maintenance='bash $APP_DIR/scripts/maintenance.sh'" >> "$HOME/.bashrc"
  echo "Shortcut installed: maintenance on | off | status  (open a new terminal first)."
fi

echo
echo "DEPLOY OK: $(git log --oneline -1)"
