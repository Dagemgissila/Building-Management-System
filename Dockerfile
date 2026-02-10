FROM node:20-alpine
WORKDIR /app

# Copy package.json and install deps
COPY package*.json ./
RUN npm install

# Copy the rest and build TypeScript
COPY . .
RUN npm run build
COPY .env.test .env
# Generate Prisma client
RUN npx prisma generate

# Expose port and start app
EXPOSE 3000
CMD ["npm", "run", "start"]
