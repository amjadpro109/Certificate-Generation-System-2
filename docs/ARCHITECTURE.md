# Certificate Management System — Phase 1: Architecture & Folder Structure

## 1. Architectural Style

**Layered / Clean Architecture on the backend, feature-sliced structure on the frontend.**

Why: this system has real domain complexity (templates, placeholders, form builder,
Excel import, Google Sheets sync, PDF rendering, QR verification) that will keep
growing. A single "routes call the DB directly" FastAPI app would get unmaintainable
fast. Separating **API → Services → Repositories → Models** means:

- Business rules (e.g. "a template can't be deleted if certificates reference it")
  live in `services/`, not scattered across route handlers.
- `repositories/` is the only layer that talks SQLAlchemy. If we ever swap
  PostgreSQL details, add caching, or add a read-replica, only this layer changes.
- `schemas/` (Pydantic) are the API contract, decoupled from `models/` (DB tables).
  This lets the DB evolve without breaking the API response shape, and vice versa.
- Each layer is independently testable: services can be unit-tested with mocked
  repositories, no DB required.

## 2. Backend Structure (`backend/`)

```
backend/
├── app/
│   ├── main.py                # FastAPI app instance, router registration
│   ├── core/                  # config, security (JWT), settings, DI, logging
│   ├── api/v1/                # thin route handlers only — no business logic
│   │   (auth.py, organizations.py, templates.py, forms.py,
│   │    certificates.py, excel.py, google.py, verify.py, dashboard.py, users.py)
│   ├── models/                # SQLAlchemy ORM models (1 file per aggregate)
│   ├── schemas/                # Pydantic request/response models
│   ├── repositories/          # DB access only (CRUD + queries), no business rules
│   ├── services/               # business logic, orchestration across repositories
│   │   (certificate_generator.py, template_renderer.py, excel_import.py,
│   │    google_sync.py, qr_service.py, audit_service.py, auth_service.py)
│   ├── integrations/google/    # Google Sheets/Forms API client, isolated from services
│   ├── templates_engine/       # placeholder substitution + PDF rendering logic
│   └── utils/                  # generic helpers (file naming, hashing, pagination)
├── storage/                    # local storage backend (uploads, certificates, template backgrounds)
├── alembic/                    # DB migrations
├── tests/unit + tests/integration
└── requirements.txt
```

**Key decision — storage abstraction:** `storage/` on disk is only the *default*
implementation. In Phase 3 we'll define a `StorageBackend` interface (`save`,
`get_url`, `delete`) with a `LocalStorageBackend` implementation now and an
`S3StorageBackend` later. Services never touch the filesystem directly — they call
the interface. This satisfies the "local storage, easy to replace with S3"
requirement without a rewrite later.

**Key decision — PDF engine choice:** WeasyPrint (HTML/CSS → PDF) is better suited
here than ReportLab because certificate templates are visually rich (background
image + free-positioned text + branding colors), and HTML/CSS is a far more
natural way to author/preview a template than programmatic canvas drawing.
ReportLab stays in requirements.txt as a fallback for simpler, purely
text-based certificate layouts if a client needs it. This gets finalized in Phase 5.

## 3. Frontend Structure (`frontend/`)

```
frontend/src/
├── app/                # router setup, providers (auth, theme, i18n), layout shell
├── pages/               # route-level components (thin, compose features)
│   (auth, dashboard, templates, organizations, forms, certificates, verify)
├── features/            # feature-sliced modules: api calls, state, logic per domain
│   (auth, templates, organizations, certificates)
├── components/
│   ├── ui/               # generic design-system primitives (Button, Input, Modal…)
│   ├── layout/           # Sidebar, Topbar, RTL-aware shell
│   ├── template-editor/  # drag-and-drop placeholder positioning canvas
│   └── form-builder/     # Google-Forms-style dynamic form builder
├── lib/                 # axios instance, query client, constants
├── hooks/                # shared hooks (useAuth, usePermissions, useDebounce)
├── i18n/locales/         # en.json, ar.json
└── types/                # shared TypeScript types (mirrors backend schemas)
```

**Key decision — feature-sliced over pure MVC:** `features/templates/` bundles its
own API hooks, types, and state together rather than spreading "all API calls" in
one folder and "all state" in another. This scales much better once there are 6+
domains (templates, orgs, forms, certificates, users, audit logs) — each domain
can be worked on independently without touching shared files, and it maps 1:1 to
backend modules, which keeps mental context-switching low.

**Key decision — i18n/RTL from day one:** Arabic + English with RTL is a
first-class requirement, not an afterthought. Baking `i18n/` and RTL-aware layout
primitives into `components/layout/` from Phase 1 avoids a painful retrofit later
(RTL bugs are usually layout/CSS-direction bugs that are cheap to prevent and
expensive to fix after the fact).

## 4. Database Design Direction (detailed schema comes in Phase 2)

Core aggregates, matching the modules in the brief:

- **Identity/Access:** `users`, `roles`, `user_roles` (or a single `role` enum column
  if roles stay simple — decided in Phase 2), `audit_logs`
- **Branding:** `organizations` (logo, colors, signature, stamp, footer, contact)
- **Template engine:** `templates`, `template_placeholders` (position/font/color
  per placeholder, so templates stay data-driven and editable without code)
- **Forms:** `forms`, `form_fields`, `form_submissions`
- **Issuance:** `certificates`, `certificate_data` (resolved placeholder values,
  kept for audit/reprint), `certificate_files` (PDF path + QR path + storage backend)
- **Integrations:** `google_connections` (per-organization OAuth tokens + sheet ID
  + last-synced-row, to support polling for new responses)

This separation (e.g. `certificate_data` separate from `certificates`) matters
because it lets us regenerate a certificate's PDF later (template redesign, typo
fix) without losing the original submitted values, and keeps the audit trail
intact even if a template is edited afterward.

## 5. Cross-Cutting Concerns Decided Now

| Concern | Decision | Why |
|---|---|---|
| Auth | JWT access + refresh token, role claims embedded | Stateless, scales horizontally, works cleanly with SPA frontend |
| Authorization | Role check as a FastAPI dependency (`require_role(...)`), not scattered `if` checks | Central, testable, consistent 403 behavior |
| File storage | Interface + Local/S3 implementations | Meets explicit "easy to replace with S3" requirement |
| Multi-tenancy | Single DB, `organization_id` foreign key on scoped tables (not separate DBs) | Simplest model that still supports "unlimited organization identities"; can be revisited if true tenant isolation is needed later |
| Migrations | Alembic, one migration per schema change, committed to repo | Reproducible schema across dev/staging/prod |
| Background sync (Google Sheets) | Polling job (not webhooks) in Phase 5, swappable for Apps-Script-triggered webhook later | Google Forms→Sheets has no native push webhook; polling is the reliable default |

## 6. What's Deliberately Deferred

- Exact table columns/types/constraints → **Phase 2**
- Actual endpoint implementations → **Phase 3**
- Actual React components/pages → **Phase 4**
- Placeholder-substitution + PDF rendering pipeline details → **Phase 5**
- Test strategy/coverage targets → **Phase 6**
- Production deployment (CI/CD, secrets, TLS, backups) → **Phase 7**

## 7. What's Scaffolded Already (this delivery)

- Full folder tree for `backend/`, `frontend/`, `database/`, `infra/`, `docs/`
- `docker-compose.yml` wiring Postgres + backend + frontend for local dev
- Backend/frontend Dockerfiles
- `backend/app/main.py` — minimal FastAPI app with a `/health` route (proves the
  container boots; no business endpoints yet, by design)
- `backend/requirements.txt`, `frontend/package.json` — dependency lists matching
  the agreed stack
- `.env.example` — every config value the system will need, with sane local defaults

Run locally right now (skeleton only — no real functionality yet):

```bash
cp .env.example .env
docker compose up --build
# backend health check: http://localhost:8000/health
# frontend dev server:  http://localhost:5173
```

---

**Next step:** say "go to Phase 2" and I'll design the full database schema
(tables, columns, types, relationships, indexes) matching this structure.
