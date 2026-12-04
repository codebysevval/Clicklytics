from datetime import datetime

from pydantic import BaseModel, HttpUrl


class LinkCreate(BaseModel):
    """POST /api/links isteginin govdesi."""
    url: HttpUrl
    custom_code: str | None = None


class LinkOut(BaseModel):
    """Link cevaplarinin bicimi (docs/api.md ile ayni)."""
    id: int
    short_code: str
    short_url: str
    original_url: str
    click_count: int
    created_at: datetime