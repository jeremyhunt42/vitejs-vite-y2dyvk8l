# Multi-stage build for React frontend
FROM node:18-alpine as frontend-build

WORKDIR /app/frontend

# Copy frontend package files
COPY package*.json ./
RUN npm ci --only=production

# Copy frontend source
COPY . .

# Build the frontend
RUN npm run build

# Backend stage
FROM node:18-alpine as backend

WORKDIR /app

# Copy backend package files
COPY server/package*.json ./
RUN npm ci --only=production

# Copy backend source
COPY server/ ./

# Copy built frontend to backend public directory
COPY --from=frontend-build /app/frontend/dist ./public

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3001/api/health || exit 1

# Start the server
CMD ["npm", "start"]