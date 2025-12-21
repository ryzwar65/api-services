# Use Node 22 ALPINE version
# BUILDER
FROM --platform=linux/amd64 node:22-alpine AS builder

# Setup Working directory
WORKDIR /app

# Copy Package files
COPY package*.json ./

# Install yarn
RUN apk add --no-cache yarn

# Install Dependencies
COPY package.json yarn.lock ./
RUN yarn install

# Copy Project
COPY . .

# Build the project
RUN yarn build

# RUNNING
FROM --platform=linux/amd64 node:22-alpine

# Setup Working directory
WORKDIR /app

ENV NODE_ENV=production

# Install yarn
RUN apk add --no-cache yarn

# Copy package files
COPY package.json yarn.lock ./

# Install ONLY production dependencies
RUN yarn install

COPY --from=builder /app/dist ./dist

# Create needed folders
RUN mkdir -p logs uploads

EXPOSE 8010

CMD ["node", "dist/main.js"]
