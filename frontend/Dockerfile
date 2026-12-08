# Stage 1: Build React frontend
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_API_URL=/api
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build


# Stage 2: Serve frontend using Nginx
FROM nginx:alpine AS production

# Defaults keep local docker compose working; Render overrides these
ENV PORT=80
ENV BACKEND_URL=http://backend:5000
ENV BACKEND_HOST=backend

COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]