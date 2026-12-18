# Oreamo Agent

Agent server for Oreamo, built with FastAPI, SQLAlchemy and PostgreSQL.

## Tech Stack

| Category     | Library                           |
| ------------ | --------------------------------- |
| Framework    | FastAPI, Uvicorn                  |
| Language     | Python 3.14                       |
| Package      | uv, make                          |
| Database     | PostgreSQL, Alembic               |
| Persistence  | SQLAlchemy 2.0 (asyncio, asyncpg) |
| Cache        | Redis                             |
| LLM          | LiteLLM Proxy, OpenAI SDK         |
| API Docs     | OpenAPI (Swagger UI)              |
| Code Quality | Ruff, ty                          |

## Requirements

- Python 3.14
- uv, make
- Docker

## Getting Started

Run all services with Docker at the repository root.

```bash
make up
```

### Run Directly

Start the dependent services with Docker, then run this service directly at the repository root.

```bash
make up infra
make -C agent migrate
make run agent
```

The server runs on `http://localhost:8000`.

- Swagger UI: `http://localhost:8000/docs`

## LLM

The agent calls only the LiteLLM Proxy, with the OpenAI SDK. The proxy forwards the request to the actual model.

```
agent -> LiteLLM Proxy (:4000) -> LLM
```

The models are added in Setting > Service > LLM of the web, each with a key, a type (Generation or Embedding), a provider, a model and an API key. The API server keeps them in the `TB_LLM_CONFIG` table with the API key encrypted, so adding or changing a model does not reach the agent. The agent is called only when a model is actually called: it gets the key of the model, reads the config of the model from the table, decrypts the API key and sends it to the proxy with the request. The key identifies the model and cannot be changed after it is added. A disabled model is not called, and the default model cannot be disabled. LiteLLM Proxy only relays and has no database. The Connection Test button calls a saved model this way.

After changing `docker/litellm/config.yaml`, run `docker compose up -d --force-recreate litellm`, since Compose does not notice a change of the mounted file. The NVIDIA free endpoint is a trial service for development and tests, so do not send personal or confidential data.

## Environment

`.env` is for local development with Docker services. Write the secrets in `.env.local`, which is not committed and overrides `.env`.

| Variable             | Description                               |
| -------------------- | ----------------------------------------- |
| `DB_CLEAN_ON_ERROR`  | Clean database on migration error (local) |
| `LLM_BASE_URL`       | OpenAI compatible URL of LiteLLM Proxy    |
| `LITELLM_MASTER_KEY` | Master key of LiteLLM Proxy               |
| `LLM_API_KEY_SECRET` | Key to decrypt the API keys of the models |

On a server, set the values with environment variables.

## Scripts

| Script           | Description                       |
| ---------------- | --------------------------------- |
| `make sync`      | Install dependencies              |
| `make run`       | Run the server                    |
| `make migrate`   | Run database migrations           |
| `make lint`      | Lint with Ruff                    |
| `make format`    | Format with Ruff                  |
| `make typecheck` | Type check with ty                |
| `make check`     | Lint, format check and type check |
