# Oreamo API

API server for Oreamo, built with Spring Boot, MyBatis and PostgreSQL.

## Tech Stack

| Category     | Library                                              |
| ------------ | ---------------------------------------------------- |
| Framework    | Spring Boot 4.0 (Web MVC, Security, AOP, Validation) |
| Language     | Java 25                                              |
| Build        | Gradle 9.6                                           |
| Database     | PostgreSQL, Flyway                                   |
| Persistence  | MyBatis 4, PageHelper                                |
| Cache        | Redis                                                |
| Storage      | AWS S3 (LocalStack for local)                        |
| Auth         | JWT (jjwt) with cookie-based access/refresh tokens   |
| API Docs     | springdoc-openapi (Swagger UI)                       |
| Code Quality | Spotless (Palantir Java Format)                      |

## Requirements

- JDK 25
- Docker

## Getting Started

Run all services with Docker at the repository root.

```bash
make up
```

### Run Directly

Start the dependent services with Docker, then run this service directly at the repository root.

```bash
make up infra agent
make run api
```

The server runs on `http://localhost:8080`.

- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- Flyway creates tables and inserts mock data on startup.
- Default accounts: `oreamo-system`, `oreamo-service`, `oreamo-manager`, `oreamo-developer`

## Environment

| Profile       | Config File                   | Description                            |
| ------------- | ----------------------------- | -------------------------------------- |
| `development` | `application-development.yml` | Local development with Docker services |
| `production`  | `application-production.yml`  | Docker image                           |

`application.yml` has the common settings. `development` is used without a setting, and on a server, set the values of `production` with environment variables.

| Variable                | Description                                            |
| ----------------------- | ------------------------------------------------------ |
| `FLYWAY_CLEAN_ON_ERROR` | Clean database on migration error (`true` with `make`) |

## Scripts

| Script                    | Description          |
| ------------------------- | -------------------- |
| `./gradlew bootRun`       | Run the server       |
| `./gradlew build`         | Build the project    |
| `./gradlew test`          | Run tests            |
| `./gradlew spotlessApply` | Format with Spotless |
| `./gradlew spotlessCheck` | Check formatting     |
