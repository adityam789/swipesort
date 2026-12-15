"""An image indexed before a vision model existed is captioned (and re-embedded) on the next session."""

from __future__ import annotations

import sqlite3
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from PIL import Image

from swipesort.config import Settings
from swipesort.main import create_app
from swipesort.ml.providers.fake import FakeProvider


def _run(tmp_path: Path) -> None:
    s = Settings()
    s.models.provider = "fake"
    s.batch.min_size = s.batch.inbox_min_size = 10**9
    app = create_app(db_path=tmp_path / "t.db", settings=s, static_dir=None)
    client = TestClient(app)
    sid = int(client.post("/api/sessions", json={
        "input_root": str(tmp_path / "in"), "output_root": str(tmp_path / "out")}).json()["id"])
    assert app.state.service.pipelines[sid].wait(60)


def _digest(tmp_path: Path) -> str:
    con = sqlite3.connect(tmp_path / "t.db")
    try:
        return str(con.execute("select digest_text from extraction where mime like 'image/%'").fetchone()[0])
    finally:
        con.close()


def test_uncaptioned_image_is_captioned_later(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    (tmp_path / "in").mkdir()
    (tmp_path / "out" / "MIS550").mkdir(parents=True)
    Image.new("RGB", (64, 64), (200, 30, 30)).save(tmp_path / "in" / "WhatsApp Image 1.jpeg")

    _run(tmp_path)  # no vision model: caption() returns ""
    assert "caption:" not in _digest(tmp_path)

    monkeypatch.setattr(FakeProvider, "caption", lambda self, image: "a tableau map of new york prices")
    _run(tmp_path)
    assert "caption: a tableau map of new york prices" in _digest(tmp_path)
