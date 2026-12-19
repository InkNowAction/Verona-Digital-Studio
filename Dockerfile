# ─────────────────────────────────────────────────────────────────────────────
# Railway detecta este Dockerfile automáticamente y lo usa para desplegar.
#
# Etapa 1: compila la web (React + Vite) → carpeta /app/dist
# Etapa 2: sirve esa carpeta con Caddy, un servidor web muy ligero.
# ─────────────────────────────────────────────────────────────────────────────

# ── Etapa 1: compilar ────────────────────────────────────────────────────────
FROM node:24-bookworm-slim AS build

WORKDIR /app

ENV NPM_CONFIG_UPDATE_NOTIFIER=false \
    NPM_CONFIG_FUND=false \
    NPM_CONFIG_AUDIT=false

# Primero solo los manifiestos: así Docker aprovecha la caché de dependencias.
COPY package.json package-lock.json ./
RUN npm ci

# Después el código y la compilación.
COPY . .
RUN npm run build

# ── Etapa 2: servir ──────────────────────────────────────────────────────────
FROM caddy:2-alpine

WORKDIR /app

COPY Caddyfile ./
COPY --from=build /app/dist ./dist

# Railway entrega el puerto en la variable PORT (el Caddyfile la lee).
EXPOSE 8080

CMD ["caddy", "run", "--config", "Caddyfile", "--adapter", "caddyfile"]
