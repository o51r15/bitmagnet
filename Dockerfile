FROM golang:1.27.4-alpine3.24 AS build

RUN apk --update add \
    gcc \
    musl-dev \
    git

RUN mkdir /build

COPY . /build

WORKDIR /build

RUN go mod download
RUN go build -ldflags "-s -w -X github.com/bitmagnet-io/bitmagnet/internal/version.GitTag=$(git describe --tags --always --dirty)"

FROM alpine:3.24

RUN apk --update add \
    curl \
    iproute2-ss \
    tini \
    && rm -rf /var/cache/apk/*

COPY --from=build /build/bitmagnet /usr/bin/bitmagnet

# tini runs as PID 1 and reaps exited child processes (health checks and the
# like); bitmagnet as PID 1 left them as zombies until the pids limit was hit.
ENTRYPOINT ["/sbin/tini", "--", "bitmagnet"]
# Starts the workers.enabled set (env WORKERS_ENABLED); pass --keys to choose explicitly.
CMD ["worker", "run"]
