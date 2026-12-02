FROM node:24-alpine

WORKDIR /app

COPY package.json ./package.json
COPY package-lock.json ./package-lock.json

RUN npm ci

COPY dist/ .

EXPOSE 3000

CMD ["npm", "run", "start:prod"]