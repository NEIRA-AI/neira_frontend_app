FROM node:22-bookworm-slim AS source
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production=false --non-interactive

COPY . .

FROM source AS checks
RUN yarn typecheck
RUN yarn lint

FROM source AS build
RUN yarn build

FROM alpine:3.24
RUN apk add --no-cache nginx nginx-mod-http-brotli
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/

USER nginx
EXPOSE 8080
CMD ["nginx", "-e", "stderr", "-g", "daemon off;"]
