# syntax=docker/dockerfile:1

FROM oven/bun:1.4.5-slim AS build
WORKDIR /app

COPY package.json bun.lock ./
RUN --mount=type=cache,id=bun-downloads,target=/root/.bun/install/cache,sharing=locked \
    bun install --frozen-lockfile

COPY astro.config.mjs tsconfig.json ./
COPY src ./src
COPY public ./public
# Astro usa el origen para las canonical y el sitemap.
ARG SITE_URL
RUN bun --bun run build

FROM caddy:2.11.9-alpine
COPY --from=build /app/dist /app/dist
COPY Caddyfile /etc/caddy/Caddyfile
RUN chown -R nobody:nobody /config /data
USER nobody

ENV STATIC_ROOT=/app/dist
ENV PORT=3000
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null "http://127.0.0.1:${PORT}/health" || exit 1
