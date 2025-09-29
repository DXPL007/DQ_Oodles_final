# Build System Dockerfile
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Copy startup script
COPY startup-build.sh /app/startup-build.sh

# Create dist directory
RUN mkdir -p dist

# Make startup script executable and install curl
RUN chmod +x /app/startup-build.sh && apk add --no-cache curl

# Expose port for development server
EXPOSE 5173

# Run automatic build and sync on startup
CMD ["/app/startup-build.sh"]
