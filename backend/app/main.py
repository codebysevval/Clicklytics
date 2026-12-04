from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import models  # noqa: F401  (tabloların Base'e kaydolması için)
from app.config import settings
from app.database import Base, engine


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Sprint 1 için yeterli; ileride Alembic migration'a geçilebilir
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="URL Shortener API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


# Elif: router'lar hazır oldukça buraya eklenecek
# from app.routers import auth, links, redirect, stats
# app.include_router(auth.router)
# app.include_router(links.router)
# app.include_router(stats.router)
# app.include_router(redirect.router)  # /{short_code} en sonda olmalı
