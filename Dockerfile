FROM node:24.13.1-bookworm@sha256:00e9195ebd49985a6da8921f419978d85dfe354589755192dc090425ce4da2f7

# Install system dependencies required for production environment.
RUN apt-get update && \
    apt-get install -y dumb-init && \
    rm -rf /var/lib/apt/lists/*

# Copy source files.
COPY package.json package-lock.json .npmrc react-router.config.ts tsconfig.json vite.config.ts /home/node/routing-react/
COPY src/ /home/node/routing-react/src/

# Set working directory.
WORKDIR /home/node/routing-react/

# Install dependencies from package-json.lock file.
RUN npm clean-install

# Build the production version of the application.
RUN npm run build

EXPOSE 3000

# Change the root user to an unprivileged user for security reasons.
USER node

# Start the production version of the application. The dumb-init binary runs as the init process.
CMD ["dumb-init", "npm", "run", "start"]
