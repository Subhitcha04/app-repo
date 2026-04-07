# ── Stage 1: Build ────────────────────────────────────────────────────────────
# Start from a minimal Node.js base image (Alpine = lightweight, ~5 MB)
FROM node:18-alpine AS build

# Set working directory inside the container
WORKDIR /app

# Copy package files FIRST — Docker caches this layer
# Only re-runs npm install if package.json changes (faster rebuilds)
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# ── Stage 2: Final image ───────────────────────────────────────────────────────
# Start fresh from the same base — this is multi-stage build
# Keeps the final image lean by excluding build tools
FROM node:18-alpine

WORKDIR /app

# Copy only installed node_modules and source code from build stage
COPY --from=build /app/node_modules ./node_modules
COPY src/ ./src/
COPY package.json ./

# Tell Docker this container listens on port 3000
EXPOSE 3000

# Set default version — CI will override this with the real git SHA
ENV APP_VERSION=local

# Command that runs when the container starts
CMD ["node", "src/server.js"]
