FROM node:25-slim AS builder

WORKDIR /app

# Step 1. Install pnpm
RUN npm install -g pnpm@12.3.4

# Step 2. Install dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts

# Step 3. Build the application
COPY . .

RUN pnpm build

# Step 4. Serve the build with nginx
FROM nginx:alpine

COPY docker/nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/dist /usr/share/nginx/html

# Set at run time. The build value of VITE_API_URL is used when it is empty.
ENV API_URL=""

EXPOSE 3000
