# eTabeeb public website (static landing pages; no database, no secrets).
# Build:  docker build --build-arg BASE_PATH=/etabeeb -t etabeeb-web:<tag> .
#         (BASE_PATH='' once Caddy serves the site at the domain root)
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/
RUN npm ci --ignore-scripts=false --no-audit --no-fund

FROM node:22-alpine AS builder
WORKDIR /app
ARG BASE_PATH=/etabeeb
ARG SITE_ORIGIN=https://etabeeb.online
ENV NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production \
    NEXT_PUBLIC_BASE_PATH=${BASE_PATH} \
    NEXT_PUBLIC_SITE_ORIGIN=${SITE_ORIGIN}
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/web ./apps/web
RUN npm run build --workspace=apps/web

FROM node:22-alpine AS runner
WORKDIR /app
ARG BASE_PATH=/etabeeb
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    HEALTH_PATH=${BASE_PATH}/api/health
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:3000${HEALTH_PATH}" >/dev/null || exit 1
CMD ["node", "apps/web/server.js"]
