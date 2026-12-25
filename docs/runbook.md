# eTabeeb operations runbook

Everything here runs on the VPS (srv1962410, Ubuntu 24.04) over SSH as a sudo user.
Nothing in this file contains a secret. Never paste secret values into chat, tickets or git.

| What | Where |
|---|---|
| Public site | `etabeeb.online` → container `kozhak-etabeeb-next` (image `ghcr.io/chamani21/etabeeb/site`) |
| Portal (production) | `app.etabeeb.online` → compose project `etabeeb-v1-prod` (`127.0.0.1:3120`, container `etabeeb-v1-prod-web`) |
| Portal (staging) | compose project `etabeeb-v1` (`127.0.0.1:3110`) |
| Proxy | container `kozhak-proxy`, `/opt/kozhak/website/deployment/Caddyfile` |
| Images | built and smoke-tested by GitHub Actions; app: `ghcr.io/chamani21/etabeeb/app:<sha8>` |

> GHCR packages start **private**. Either make the two packages public (GitHub → Packages → Package settings →
> Change visibility; they hold no secrets) or run `docker login ghcr.io` on the VPS with a token that has only
> `read:packages`.

## 0. Quickest path: the deploy script

`scripts/deploy.sh` builds the images on the VPS straight from the public repo (no registry login) and runs
each step with checks: `site`, `caddy`, `app-staging`, `app-prod` (takes a database dump first). See the
header of the script for the exact commands. A VPS snapshot was taken on 25 Dec 2026 before any change.

## 1. Deploy the public site

```bash
cd /opt/kozhak/etabeeb            # wherever compose.production.v2.yml lives on the VPS
docker pull ghcr.io/chamani21/etabeeb/site:<sha8>
IMAGE_TAG=<sha8> docker compose -f deployment/compose.production.v2.yml up -d
docker inspect --format '{{.State.Health.Status}}' kozhak-etabeeb-next    # wait for "healthy"
curl -sI https://etabeeb.online/etabeeb | grep -i strict-transport
curl -s -o /dev/null -w '%{http_code}\n' https://etabeeb.online/etabeeb/login   # expect 404 (portal removed)
```
Rollback: `IMAGE_TAG=<previous tag> docker compose ... up -d` (the current live tag is `codex-stitch-a4e537f`,
local image `etabeeb-web`; re-tag it before switching if you want an instant rollback).

The new site needs **no** env file, database or upload volume. The old container mounted
`/opt/kozhak/etabeeb/shared/runtime.env` — once the new site is live, that file is no longer needed by it.

## 2. Move the site to the domain root (after step 1 works)

1. Deploy `ghcr.io/chamani21/etabeeb/site:<sha8>-root`.
2. In the Caddyfile swap block **A** for block **B** (`deployment/Caddyfile.etabeeb`), validate, reload.
3. Check: `/` → 200, `/etabeeb` → 301 to `/`, `/fa` → 200, `/sitemap.xml` lists root URLs.
4. Google Search Console: add `https://etabeeb.online/` as a property. For the HTML-tag method, rebuild the site
   with `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<code>` (or use the DNS method in the domain panel), then submit
   `https://etabeeb.online/sitemap.xml` and request indexing of `/`, `/en`, `/fa`, `/ur` and `/doctor`.
5. Google Business Profile: create/claim "Kozhak Specialist Clinic" in Chaman with the same name, address and
   WhatsApp number as the site, website `https://etabeeb.online/`. This is the biggest local-search signal.

## 3. Deploy the portal update (staging first, then production)

No database migration is needed (no migration files changed since the live commit `22b2d26c`).

```bash
# Backup first (section 5) — always, before touching production.
# Staging
cd /opt/kozhak/etabeeb-v1 && sed -i 's#^ETABEEB_V1_IMAGE=.*#ETABEEB_V1_IMAGE=ghcr.io/chamani21/etabeeb/app:<sha8>#' .env
docker compose up -d && curl -s http://127.0.0.1:3110/api/health
# test: log in as a test doctor, open a case, create + send a test prescription to your own number,
# start and join a test video call, check that 6 wrong passwords lock the test account.
# Production (only after staging passes)
cd /opt/kozhak/etabeeb-v1-prod && cp .env .env.bak.$(date +%F)
sed -i 's#^ETABEEB_V1_IMAGE=.*#ETABEEB_V1_IMAGE=ghcr.io/chamani21/etabeeb/app:<sha8>#' .env
docker compose up -d && curl -s http://127.0.0.1:3120/api/health
curl -sI https://app.etabeeb.online/login | grep -i "strict-transport\|content-security"
```
Rollback: restore `.env.bak.<date>` (image `etabeeb-v1-web:22b2d26c`) and `docker compose up -d`.

New optional env settings (defaults are sensible): `LOGIN_LOCK_MINUTES` (15), `LOGIN_MAX_FAILURES_PER_ACCOUNT` (5),
`LOGIN_MAX_ATTEMPTS_PER_IP` (30). The lockout counter is in memory, so a restart clears it.

## 4. Secrets: move them out of the hosting panel and rotate them

The production and staging `.env` contents are currently visible through the hosting panel / API
(they are stored with the Docker project there). Treat every value in them as exposed and rotate:

1. **Keep `.env` only on disk**: `chmod 600 .env; chown root:root .env`. Edit it over SSH, not through the panel,
   and redeploy with `docker compose up -d` from the shell so the panel does not store a copy.
2. **NEXTAUTH_SECRET** — `openssl rand -base64 48` → replace → `docker compose up -d`. Everyone has to sign in again.
3. **Database password** —
   `docker exec -it etabeeb-v1-prod-db psql -U <user> -c "ALTER USER <user> PASSWORD '<new>';"`,
   update `DATABASE_URL`/`POSTGRES_PASSWORD` in `.env`, `docker compose up -d`.
4. **Meta / WhatsApp** — in Meta for Developers: reset the App Secret; generate a new System User token;
   change the webhook verify token. Update the same values in `.env` **and** in the n8n credentials
   that use them, then re-verify the webhook.
5. **n8n webhook secrets / internal keys** in `.env` — generate new random values and update both sides.
6. **LiveKit** — production currently uses the project named *etabeeb-staging*. Create a separate production
   project, put its URL/key/secret in the production `.env` only, and keep the staging keys for staging.
   Check the LiveKit plan and its cost before switching; nothing has been changed.
7. After rotating, delete the stored environment from the hosting panel's Docker project (or recreate the
   project from the shell) so the old values are not kept there.

## 5. Backups and a restore test

Nightly encrypted database dump kept on the VPS and copied off it:

```bash
# one-time
apt-get install -y age
age-keygen -o /root/etabeeb-backup.key        # keep a copy of this key OFF the VPS (password manager / USB)
grep public /root/etabeeb-backup.key          # -> age1...
mkdir -p /opt/backups/etabeeb && chmod 700 /opt/backups/etabeeb

# /etc/cron.d/etabeeb-backup
15 2 * * * root docker exec etabeeb-v1-prod-db pg_dump -U <user> -Fc <db> | age -r age1<public-key> > /opt/backups/etabeeb/db-$(date +\%F).dump.age && tar -C /var/lib/docker/volumes/etabeeb_v1_prod_uploads/_data -cf - . | age -r age1<public-key> > /opt/backups/etabeeb/uploads-$(date +\%F).tar.age && find /opt/backups/etabeeb -mtime +14 -delete
```
Off-VPS copy: pull the encrypted files from another machine (`rsync -a vps:/opt/backups/etabeeb/ ./`) or with
`rclone` to storage you already use. Only the encrypted `.age` files ever leave the VPS.
Also keep the hosting provider's weekly VPS backup enabled.

**Restore test (monthly)** — on any machine with Docker:
```bash
age -d -i etabeeb-backup.key db-<date>.dump.age > db.dump
docker run -d --name restore-test -e POSTGRES_PASSWORD=test postgres:16
docker cp db.dump restore-test:/db.dump
docker exec restore-test sh -c 'createdb -U postgres r && pg_restore -U postgres -d r /db.dump'
docker exec restore-test psql -U postgres -d r -c "select count(*) from etabib_cases;"
docker rm -f restore-test && shred -u db.dump
```
Write the date and the row count in a log; a backup that was never restored is not a backup.

## 6. Stop the old stacks (after sections 1–3 are verified)

Old stacks still running: `etabib` (`/opt/etabib`, staging.etabeeb.online, port 3100), `kozhak-etabeeb`,
`kozhak-etabeeb-api`, and the old `etabeeb-web` image. For each:

1. `grep -n <name or port> /opt/kozhak/website/deployment/Caddyfile` — remove its site block first, reload Caddy.
2. If it has a database, take a final encrypted dump (section 5).
3. `docker compose -p <project> stop` (keeps containers and volumes). Wait two weeks.
4. Then `docker compose -p <project> down` — **without** `-v`; delete volumes only after the final dump has been
   restore-tested.

## 7. Monitoring

n8n workflow **eTabeeb uptime monitor** checks `https://etabeeb.online/etabeeb` and
`https://app.etabeeb.online/api/health` every 5 minutes and alerts through the SYSTEM alert workflow
(WhatsApp template `kz_system_alert`) after two consecutive failures. Update its URLs after section 2.
