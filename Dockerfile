# Stage 1: Build React frontend

FROM node:22-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

# Stage 2: Build Node.js backend
FROM node:22-alpine
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ .

# Copy React build files
COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

EXPOSE 5002

CMD ["node", "server.js"]