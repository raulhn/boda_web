FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm install 
COPY src ./src
# The named volume inherits this ownership, so the unprivileged user can write to it
RUN mkdir -p /app/uploads && chown node:node /app/uploads
USER node
EXPOSE 3000
CMD ["node", "src/index.js"]
