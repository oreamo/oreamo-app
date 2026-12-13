# Oreamo Web

Web client for Oreamo, built with React, TypeScript and Vite.

## Tech Stack

| Category     | Library                            |
| ------------ | ---------------------------------- |
| Framework    | React 19 (React Compiler), Vite 8  |
| Language     | TypeScript 5.9                     |
| Routing      | React Router 7                     |
| Server State | TanStack Query 5, Axios            |
| Client State | Zustand 5                          |
| UI           | MUI 7, Emotion, MUI X Date Pickers |
| Grid         | AG Grid 35                         |
| Form         | React Hook Form 7                  |
| Utility      | Day.js, crypto-js, react-dropzone  |
| Code Quality | ESLint 9, Prettier 3               |

## Requirements

- Node.js `>= 25` (see `.nvmrc`)
- pnpm

## Getting Started

Run all services with Docker at the repository root.

```bash
make up
```

### Run Directly

Start the dependent services with Docker, then run this service directly at the repository root.

```bash
make up infra api agent
make run web
```

The dev server runs on `http://localhost:3000`.

## Environment

| Mode          | Env File           | Description       |
| ------------- | ------------------ | ----------------- |
| `development` | `.env.development` | Local development |
| `production`  | `.env.production`  | Build             |

| Variable                  | Description                             |
| ------------------------- | --------------------------------------- |
| `VITE_API_URL`            | API server base URL                     |
| `VITE_ENCRYPT_SECRET_KEY` | Secret key for local storage encryption |

On a server, set `API_URL` of the container. It replaces `VITE_API_URL` when the container starts.

## Scripts

| Script              | Description                         |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Run dev server in `development`     |
| `pnpm build`        | Type check and build for production |
| `pnpm lint`         | Run ESLint                          |
| `pnpm lint:fix`     | Run ESLint with auto fix            |
| `pnpm format`       | Format with Prettier                |
| `pnpm format:check` | Check formatting with Prettier      |
| `pnpm preview`      | Preview the build output            |
