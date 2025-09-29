# DQ APIs Dockerfile
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for seeders)
RUN npm install

# Copy source code
COPY . .

# Copy startup workflow script
COPY startup-workflow.sh /app/startup-workflow.sh

# Create logs directory
RUN mkdir -p logs

# Make startup script executable
RUN chmod +x /app/startup-workflow.sh

# Expose port
EXPOSE 8000

# Start the application in development mode (no workflow)
CMD ["npm", "run", "dev"]
