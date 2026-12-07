# Glowora Full-Stack Multi-Brand Skincare E-Commerce Platform
FROM node:24-alpine

WORKDIR /app

# Copy package manifests first
COPY package.json ./

# Copy application source
COPY server.js ./
COPY tsconfig.json ./
COPY index.html ./
COPY backend ./backend
COPY assets ./assets
COPY .env.example ./

# Ensure runtime directories exist for SQLite database and uploaded product media
RUN mkdir -p /app/data /app/assets/uploads

ENV NODE_ENV=production
ENV PORT=3000
ENV GLOWORA_DB_PATH=/app/data/glowora.db
ENV GLOWORA_SEED_ON_BOOT=true

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then(r => { if (!r.ok) process.exit(1); }).catch(() => process.exit(1));"

# Run schema migration (and idempotent seed if enabled) then start server
CMD ["sh", "-c", "npm run migrate && npm run start"]
