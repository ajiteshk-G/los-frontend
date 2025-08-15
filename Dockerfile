# Stage 1: Build the React application
# Use a Node.js image to get npm and node
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker cache
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the application for production
# This command assumes your build output is in a 'build' directory.
# If your project uses Vite, it might be 'dist'. Adjust if necessary.
RUN npm run build

# Stage 2: Serve the application from a lightweight server
# Use a slim Node.js image
FROM node:20-alpine
WORKDIR /app

# Copy only the build artifacts from the builder stage
COPY --from=builder /app/dist ./dist

# Expose the port Cloud Run will listen on
EXPOSE 8080

# The command to start the app using 'serve', a simple static file server.
# -s flag handles routing for single-page apps.
# -l specifies the listener port.
CMD ["npx", "serve", "-s", "dist", "-l", "8080"]