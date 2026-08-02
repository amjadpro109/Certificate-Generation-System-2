"""
Certificate Management System — API entrypoint.

Phase 1 stub only. Real router wiring, middleware, and startup/shutdown
events (DB pool, storage backend init, etc.) are added in Phase 3.
"""
from fastapi import FastAPI

app = FastAPI(
    title="Certificate Management System",
    version="0.1.0",
    description="Multi-tenant, multi-template certificate issuance platform",
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


# Routers will be included here in Phase 3, e.g.:
# from app.api.v1 import auth, organizations, templates, forms, certificates, verify
# app.include_router(auth.router, prefix="/api/v1")
