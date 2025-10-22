# Anime Search - Fullstack (Test técnico)

Stack:
- Frontend: Next.js + React + TypeScript + TailwindCSS + Redux Toolkit + Axios
- Backend: Node.js + Express + TypeORM + PostgreSQL + JWT + Axios (AniList proxy)
- Dockerized (docker-compose)

## Requisitos
- Docker & Docker Compose

## Estructura
- backend/
- frontend/
- docker-compose.yml

## Levantar local (docker)
1. Copia `.env.example` si hace falta y ajusta variables.
2. Ejecuta:
   ```bash
   docker-compose down -v
   docker-compose up --build
