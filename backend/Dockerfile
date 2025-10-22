FROM node:20-bullseye

WORKDIR /app

COPY package.json yarn.lock* ./
RUN yarn install

COPY . .

EXPOSE 4000
CMD ["yarn", "dev"]