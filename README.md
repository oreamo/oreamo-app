# Oreamo Workspace

Workspace for developing the Oreamo services and their shared configuration.

## Services

| Directory | Description                                    |
| --------- | ---------------------------------------------- |
| `web/`    | Web client (React, TypeScript, Vite)           |
| `api/`    | API server (Spring Boot, MyBatis, PostgreSQL)  |
| `agent/`  | Agent server (FastAPI, SQLAlchemy, PostgreSQL) |

All services are developed together in this workspace.

## Start Services

The commands run with `make` on macOS and Linux. On Windows, run them in WSL2 (Ubuntu).

```bash
# Install make if it is not installed (Ubuntu, WSL2)
sudo apt install make
```

```bash
# Install dependencies and git hooks
make init

# Start all services
make up
```

## Commands

Run `make {command} {targets}` at the repository root. Without a target, it runs all targets of the command.

| Command           | Targets                                                                                 | Description                                 |
|-------------------|-----------------------------------------------------------------------------------------|---------------------------------------------|
| `make init`       | -                                                                                       | Install dependencies and git hooks          |
| `make up`         | `service`, `infra`                                                                      | Build and start the containers with Docker  |
| `make down`       | `service`, `infra`                                                                      | Stop and remove the containers              |
| `make run`        | `web`, `api`, `agent`                                                                   | Run the services directly in the background |
| `make stop`       | `web`, `api`, `agent`                                                                   | Stop the services run directly              |
| `make logs`       | `web`, `api`, `agent`                                                                   | Show the logs of the containers             |
| `make status`     | `web`, `api`, `agent`, `postgres`, `redis`, `localstack`, `litellm`, `service`, `infra` | Show whether the targets are running        |
| `make build`      | `web`, `api`, `agent`                                                                   | Build the services (`agent`: type check)    |
| `make lint`       | `web`, `agent`                                                                          | Check lint                                  |
| `make lint-fix`   | `web`, `agent`                                                                          | Fix lint                                    |
| `make format`     | `web`, `api`, `agent`                                                                   | Check format                                |
| `make format-fix` | `web`, `api`, `agent`                                                                   | Fix format                                  |
| `make server`     | `open` or `close`                                                                       | Make the server install bundle              |
| `make help`       | -                                                                                       | Show the commands and their targets         |

`service` is `web`, `api` and `agent`, and `infra` is `postgres`, `redis`, `localstack` and `litellm`.

`make up` keeps the containers whose image and configuration are not changed, and shows them as `Skipped`.

`make up` stops the services run directly first, and `make run` removes their containers first, so that each can use the ports.

```bash
# Start only the infrastructure
make up infra

# Rebuild and restart the changed services
make up service

# Run the web directly with the others in Docker
make up
make run web

# Fix lint and format of the web and agent
make lint-fix web agent
make format-fix web agent
```

## Services URL

| Service   | URL                   |
| --------- | --------------------- |
| `web`     | http://localhost:3000 |
| `api`     | http://localhost:8080 |
| `agent`   | http://localhost:8000 |
| `litellm` | http://localhost:4000 |

## Server Installation

Make the bundle, which is written to `bundle/` with its `.sha256` file. The service images must be published to GHCR first.

| Command             | Server network | Bundle                       | File storage |
| ------------------- | -------------- | ---------------------------- | ------------ |
| `make server open`  | Internet       | Compose, LiteLLM, `init.sh`  | AWS S3       |
| `make server close` | Closed network | The above and all the images | `localstack` |

Copy the bundle to the server and run it. `init.sh` asks for the settings and writes `.env`.

```bash
tar -xf oreamo-server-{mode}-latest.tar
cd oreamo
./init.sh
docker compose up -d
```
