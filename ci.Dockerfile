# build webui (Angular frontend)
FROM --platform=$BUILDPLATFORM node:24-alpine AS webui-builder
WORKDIR /webui
# Cache npm deps
COPY webui/package.json webui/package-lock.json ./
RUN npm ci
# Build the Angular app
COPY webui/ ./
RUN npm run build

# build app
FROM --platform=$BUILDPLATFORM golang:1.27.4-alpine3.24 AS app-builder
RUN apk add --no-cache git tzdata

ENV SERVICE=bitmagnet

WORKDIR /src

# Cache Go modules, then tidy to resolve any new transitive deps.
COPY go.mod go.sum ./
RUN go mod download

COPY . ./

# Ensure all transitive deps are cached (go mod download only fetches
# modules already in go.sum; tidy resolves any new indirect imports).
RUN go mod tidy

# Replace any committed webui/dist with the freshly built frontend
RUN rm -rf webui/dist
COPY --from=webui-builder /webui/dist ./webui/dist

ARG VERSION=dev
ARG REVISION=dev
ARG BUILDTIME
ARG TARGETOS TARGETARCH TARGETVARIANT

RUN --network=none \
export GOOS=$TARGETOS; \
export GOARCH=$TARGETARCH; \
[[ "$GOARCH" == "amd64" ]] && export GOAMD64=$TARGETVARIANT; \
[[ "$GOARCH" == "arm" ]] && [[ "$TARGETVARIANT" == "v6" ]] && export GOARM=6; \
[[ "$GOARCH" == "arm" ]] && [[ "$TARGETVARIANT" == "v7" ]] && export GOARM=7; \
echo $GOARCH $GOOS $GOARM$GOAMD64; \
go build -ldflags "-s -w \
  -X github.com/bitmagnet-io/bitmagnet/internal/version.GitTag=${VERSION} \
  -X github.com/bitmagnet-io/bitmagnet/internal/version.Revision=${REVISION} \
  -X github.com/bitmagnet-io/bitmagnet/internal/version.BuildTime=${BUILDTIME}" \
  -o /build/bitmagnet main.go

# build runner
FROM alpine:3.24 AS runner

LABEL org.opencontainers.image.source = "https://github.com/bitmagnet-io/bitmagnet"
LABEL org.opencontainers.image.licenses = "MIT"
LABEL org.opencontainers.image.base.name = "alpine:3.24"

RUN apk --no-cache add ca-certificates curl tzdata jq iproute2-ss

COPY --link --from=app-builder /build/bitmagnet* /usr/local/bin/

ENTRYPOINT ["/usr/local/bin/bitmagnet"]
# Starts the workers.enabled set (env WORKERS_ENABLED); pass --keys to choose explicitly.
CMD ["worker", "run"]
