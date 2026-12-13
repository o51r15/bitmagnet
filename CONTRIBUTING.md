# Contributing

Bug reports, fixes and suggestions are welcome. This fork has diverged a lot from upstream bitmagnet, so changes made here are unlikely to apply there, and the other way around.

## Issues

Use the [bug report](https://github.com/o51r15/bitmagnet/issues/new?template=bug_report.yml) or [feature request](https://github.com/o51r15/bitmagnet/issues/new?template=feature_request.yml) form. Check the [wiki](https://github.com/o51r15/bitmagnet/wiki), especially [Troubleshooting](https://github.com/o51r15/bitmagnet/wiki/Troubleshooting), and the [Roadmap](https://github.com/o51r15/bitmagnet/wiki/Roadmap) first. Remove info hashes, torrent names and keys from logs and screenshots before attaching them.

For anything larger than a small fix, open an issue to talk it through before writing the code.

## Development setup

You need Go 1.27, Node 24, Docker and [Task](https://taskfile.dev).

```bash
docker compose up -d postgres   # a local database
task install-webui              # web UI dependencies
task build                      # build the Go binary
task serve-webui                # Angular dev server, for web UI work
```

The binary embeds the web UI from `webui/dist`. If you change the web UI, run `task build-webui` and commit the rebuilt files with your change.

`Dockerfile_dev` and `flake.nix` are also available if you prefer a container or Nix shell.

## Before opening a pull request

The Checks workflow runs these, and they need to pass:

```bash
go vet ./...
go test ./...       # needs Postgres
task lint-golangci  # golangci-lint
task lint           # ESLint and Prettier
task test-webui
```

golangci-lint only fails on issues in code changed since the 1.0.0 baseline, so older warnings in files you touch don't block you, but please don't add new ones.

If you change the GraphQL schema or the database models, run the matching `task gen-*` target and commit the generated files. New migrations go through `task create-migration`.

Keep pull requests to one change each, and add a line to the `[Unreleased]` section of [CHANGELOG.md](CHANGELOG.md) if users would notice the difference.

## License

By contributing you agree that your work is released under the [MIT License](LICENSE).
