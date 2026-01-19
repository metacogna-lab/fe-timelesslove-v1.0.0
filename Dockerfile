# Multi-stage build for React/Vite frontend
# This Dockerfile builds the frontend and serves it with nginx

# Stage 1: Build - Compile TypeScript and bundle with Vite
FROM oven/bun:1 as builder

WORKDIR /app

# Copy package files
COPY package.json bun.lock* ./

# Install dependencies with frozen lockfile for reproducible builds
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build arguments - these will be injected at build time
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_API_BASE_URL
ARG VITE_API_VERSION=v1
ARG VITE_ENVIRONMENT=production

# Set build-time environment variables
# Vite embeds these into the compiled JavaScript at build time
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_API_VERSION=$VITE_API_VERSION
ENV VITE_ENVIRONMENT=$VITE_ENVIRONMENT

# Build the application
# Note: This requires backend to be running for type generation
# In production, you may want to skip type generation or use cached types
RUN bun run build

# Stage 2: Serve - Lightweight nginx to serve static files
FROM nginx:alpine

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom nginx configuration for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Add labels for documentation
LABEL maintainer="Timeless Love Team"
LABEL description="Timeless Love Frontend - React/Vite SPA"

# Expose port 8080
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Start nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
