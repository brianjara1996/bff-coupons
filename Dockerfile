# COMMANDS
# docker build . -t <user-docker>/<app-name>
# docker run -d -p 8080:8080 --name <container-name> --env-file <.env> <user-docker>/<app-name>

# EXAMPLES
# Standar build
# docker build -t nestjs-template-bff .

# Build with ARG
# docker build --build-arg NODE_VERSION=20.18.0-alpine3.20 --build-arg APP_PORT=3000 --build-arg IMAGE_NAME=my-nestjs-app -t nestjs-template-bff .
# docker build --build-arg NODE_VERSION=20.18.0-alpine3.20 --build-arg APP_PORT=8080 --build-arg IMAGE_NAME=my-nestjs-app -t nestjs-template-bff .

# Run
# docker run -d -p 8080:8080 --name nestjs-template-bff-app --env-file .env nestjs-template-bff
# docker run -it -p 8080:8080 --name nestjs-template-bff-app --env-file .env nestjs-template-bff
# docker system prune

#docker run -it --rm --entrypoint=sh nestjs-template-bff

ARG IMAGE_NAME=nestjs-template-bff
ARG APP_PORT=8080
ARG NODE_VERSION=20.18.0-alpine3.20
ARG BASE_IMG_REPO_URL=node

FROM ${BASE_IMG_REPO_URL}:${NODE_VERSION}

LABEL name=${IMAGE_NAME}

USER node
WORKDIR /usr/src/app

COPY ./package*.json ./
COPY ./yarn.lock ./
COPY ./node_modules/ ./node_modules/
COPY ./dist ./dist

EXPOSE ${APP_PORT}
ENTRYPOINT ["yarn", "start"]
