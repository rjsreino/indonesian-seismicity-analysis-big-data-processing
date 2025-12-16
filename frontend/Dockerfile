# Use Node image to build/run the app
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Expose the default Vite port
EXPOSE 5173

# Run in development mode (host 0.0.0.0 is needed for Docker)
CMD ["npm", "run", "dev", "--", "--host"]