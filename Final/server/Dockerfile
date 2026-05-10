FROM node:18-slim

# Install OpenSSL — required by Prisma's query engine binary
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npx prisma generate

EXPOSE 5000

# Run migrations at startup (against the live DB), then start the server
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
