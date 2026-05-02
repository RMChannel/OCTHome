FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage di produzione: usiamo Node per servire sia l'API che il build di React
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
# In produzione non servono le devDependencies
RUN npm install --production
COPY --from=build /app/build ./build
COPY server.js .

EXPOSE 5001
ENV NODE_ENV=production
# In Docker facciamo ascoltare su 0.0.0.0
CMD ["node", "server.js"]
