# syntax=docker/dockerfile:1
# eTabib V1 app (app.etabeeb.online) — production image.
# Includes Chromium (prescription rendering) and FFmpeg (doctor voice notes).
# Runs `next start` from apps/web so runtime assets under src/lib/etabib/rx/assets resolve.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/
COPY packages/db/package.json ./packages/db/
RUN npm ci --ignore-scripts --no-audit --no-fund

FROM node:22-bookworm-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 NODE_ENV=production
# Workspace node_modules (root and per-package) from the deps stage
COPY --from=deps /app ./
COPY . .
# Build-time placeholder only; the real secret comes from the runtime .env
RUN NEXTAUTH_SECRET=build-time-placeholder npm run build --workspace=apps/web \
 && npm prune --omit=dev --ignore-scripts --no-audit --no-fund

FROM node:22-bookworm-slim AS runner
RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium ffmpeg fonts-noto-core tini ca-certificates \
 && rm -rf /var/lib/apt/lists/*
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 \
    CHROMIUM_PATH=/usr/bin/chromium FFMPEG_PATH=/usr/bin/ffmpeg FFPROBE_PATH=/usr/bin/ffprobe
WORKDIR /app
RUN groupadd --system --gid 1001 nodejs && useradd --system --uid 1001 --gid nodejs nextjs \
 && mkdir -p /app/private-uploads && chown nextjs:nodejs /app/private-uploads
COPY --from=builder --chown=nextjs:nodejs /app /app
USER nextjs
WORKDIR /app/apps/web
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "../../node_modules/next/dist/bin/next", "start", "-p", "3000"]
