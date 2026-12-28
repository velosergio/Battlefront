FROM node:24-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl \
    && rm -rf /var/lib/apt/lists/* \
    && chown node:node /app

FROM base AS dependencies
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install --global "$(node -p 'require("./package.json").packageManager')"
USER node
RUN pnpm install --frozen-lockfile

FROM dependencies AS migrate
COPY --chown=node:node prisma.config.ts ./
COPY --chown=node:node prisma ./prisma
CMD ["pnpm", "db:migrate"]

FROM migrate AS build
# Prisma lee la URL al cargar su configuración. Generar el cliente no abre conexiones.
RUN DATABASE_URL=mysql://localhost/battlefront pnpm db:generate
COPY --chown=node:node . .
RUN pnpm build:web

FROM base AS runtime
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["node", "server.js"]
