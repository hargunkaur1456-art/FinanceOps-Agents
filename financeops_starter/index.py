"""Vercel entry point: a view-only demo of FinanceOps.

On Vercel (the VERCEL environment variable is set) this copies the bundled demo
database (demo_snapshot/financeops-demo.sqlite3: the synthetic Maple Comfort
business, fictional customers only) to /tmp, the only writable folder, and turns
on read-only mode: every request that would change something (POST, PUT, PATCH,
DELETE) gets a 403 "view-only demo" answer. No worker runs and no model is
called, so nothing moves on its own and nothing costs money.

Locally nothing changes: start.sh still runs `uvicorn api:create_app --factory`.
"""
import os
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))

if os.environ.get("VERCEL"):
    target = "/tmp/financeops-demo.sqlite3"
    if not os.path.exists(target):
        shutil.copy(os.path.join(HERE, "demo_snapshot", "financeops-demo.sqlite3"), target)
    os.environ.setdefault("FINANCEOPS_DB", target)
    os.environ.setdefault("FINANCEOPS_ENABLE_DEMO", "1")
    os.environ.setdefault("FINANCEOPS_READONLY", "1")
    os.environ.setdefault("FINANCEOPS_EXTRA_HOSTS", "*.vercel.app")  # api.py otherwise answers only to localhost
    os.environ.pop("ANTHROPIC_API_KEY", None)  # never call a model from the public demo

from api import create_app  # noqa: E402  (the environment above must be set first)

app = create_app()

if os.environ.get("FINANCEOPS_READONLY") == "1":
    from fastapi.responses import JSONResponse

    @app.middleware("http")
    async def view_only(request, call_next):
        if request.method not in ("GET", "HEAD", "OPTIONS"):
            return JSONResponse({"detail": "This is a view-only demo: changes are turned off."}, status_code=403)
        return await call_next(request)
