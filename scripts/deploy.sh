#!/usr/bin/env bash
# eTabeeb deploy helper — run on the VPS as root:
#   curl -fsSL https://raw.githubusercontent.com/chamani21/etabeeb/claude/etabeeb-public-site/scripts/deploy.sh -o /root/etabeeb-deploy.sh
#   bash /root/etabeeb-deploy.sh site      # build + start the new public site (root variant)
#   bash /root/etabeeb-deploy.sh caddy     # validate the merged Caddyfile, then reload the proxy
#   bash /root/etabeeb-deploy.sh app-staging | app-prod
# Builds from the public GitHub repo, so no registry login is needed. Never prints secrets.
set -euo pipefail
REPO=https://github.com/chamani21/etabeeb.git
SITE_REF=${SITE_REF:-claude/etabeeb-public-site}
APP_REF=${APP_REF:-claude/etabeeb-app-hardening}
CADDYFILE=/opt/kozhak/website/deployment/Caddyfile
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

fetch() { git clone -q --depth 1 -b "$1" "$REPO" "$WORK/src"; git -C "$WORK/src" rev-parse --short=8 HEAD; }

case "${1:-}" in
  site)
    SHA=$(fetch "$SITE_REF")
    docker build -q --build-arg BASE_PATH= -t "etabeeb-site:$SHA" "$WORK/src"
    docker rm -f etabeeb-site >/dev/null 2>&1 || true
    docker run -d --name etabeeb-site --restart unless-stopped --network kozhak_internal \
      --read-only --tmpfs /tmp --tmpfs /app/apps/web/.next/cache \
      --cap-drop ALL --security-opt no-new-privileges:true "etabeeb-site:$SHA" >/dev/null
    for i in $(seq 1 30); do
      [ "$(docker inspect -f '{{.State.Health.Status}}' etabeeb-site)" = healthy ] && break; sleep 2
    done
    docker run --rm --network kozhak_internal curlimages/curl -fsS -o /dev/null -w 'etabeeb-site / -> %{http_code}\n' http://etabeeb-site:3000/
    echo "Now point etabeeb.online at etabeeb-site:3000 (block B in deployment/Caddyfile.etabeeb) and run: $0 caddy"
    ;;
  caddy)
    cp "$CADDYFILE" "$CADDYFILE.bak.$(date +%F-%H%M)"
    docker exec kozhak-proxy caddy validate --config /etc/caddy/Caddyfile
    docker exec kozhak-proxy caddy reload --config /etc/caddy/Caddyfile
    for u in https://etabeeb.online/ https://etabeeb.online/etabeeb https://app.etabeeb.online/api/health; do
      curl -s -o /dev/null -w "$u -> %{http_code} %{redirect_url}\n" "$u"
    done
    ;;
  app-staging|app-prod)
    DIR=/opt/kozhak/etabeeb-v1; PORT=3110
    [ "$1" = app-prod ] && DIR=/opt/kozhak/etabeeb-v1-prod && PORT=3120
    ENVF=$(ls "$DIR"/.env "$DIR"/.deploy/.env 2>/dev/null | head -1)
    SHA=$(fetch "$APP_REF")
    docker build -q -f "$WORK/src/Dockerfile.app" -t "etabeeb-v1-web:$SHA" "$WORK/src"
    if [ "$1" = app-prod ]; then
      DB=etabeeb-v1-prod-db
      mkdir -p /opt/backups/etabeeb && chmod 700 /opt/backups/etabeeb
      docker exec "$DB" sh -c 'pg_dump -U "$POSTGRES_USER" -Fc "$POSTGRES_DB"' > "/opt/backups/etabeeb/pre-deploy-$(date +%F-%H%M).dump"
      echo "database backed up to /opt/backups/etabeeb"
    fi
    cp "$ENVF" "$ENVF.bak.$(date +%F-%H%M)"
    sed -i "s#^ETABEEB_V1_IMAGE=.*#ETABEEB_V1_IMAGE=etabeeb-v1-web:$SHA#" "$ENVF"
    COMPOSE=$(ls "$DIR"/compose.yml "$DIR"/docker-compose.yml "$DIR"/.deploy/compose.yml 2>/dev/null | head -1)
    docker compose -f "$COMPOSE" --env-file "$ENVF" up -d
    sleep 15
    curl -fsS "http://127.0.0.1:$PORT/api/health" && echo
    echo "Rollback: restore the newest $ENVF.bak.* and run: docker compose -f $COMPOSE --env-file $ENVF up -d"
    ;;
  *) echo "usage: $0 site|caddy|app-staging|app-prod"; exit 1 ;;
esac
