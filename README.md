# URL Shortener + Analytics Dashboard

A URL shortener with click analytics, built with FastAPI, PostgreSQL, Redis and React.
Developed with Scrum in two one-week sprints.

> Work in progress. Screenshots and live demo link will be added at the end of Sprint 2.

## Tech stack

- **Backend:** Python 3.12, FastAPI, SQLAlchemy, PostgreSQL, Redis
- **Frontend:** React (Vite), Tailwind CSS, Chart.js
- **DevOps:** Docker Compose, GitHub Actions

## Run locally

```bash
cp .env.example .env
docker compose up --build
```

- API: http://localhost:8000
- API docs (Swagger): http://localhost:8000/docs

## Run tests

```bash
cd backend
pip install -r requirements.txt
python -m pytest
```

## Team

| Name | Role |
| --- | --- |
| Elif | Backend (API, database, Redis) |
| Şevval | Frontend, CI, deployment |

API contract: [docs/api.md](docs/api.md)
