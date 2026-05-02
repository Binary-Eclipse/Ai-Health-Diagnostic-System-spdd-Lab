# Development Log: AI Health Diagnostic System

---

## Session 1 — Scaffolding & Core Logic
**Date:** 2026-05-01

### What was done
- Initialized 3-tier microservice directory structure (`client/`, `server/`, `ai-service/`, `data/`).
- **Client**: Scaffolded React app with Tailwind CSS and Lucide icons. Created components: `SymptomInput.jsx`, `XrayUpload.jsx`, `TriageDisplay.jsx`, `PriceTicker.jsx`, hook `useTriage.js`, and API service `api.js`.
- **Orchestrator**: Implemented Express server with Gemini 1.5 Flash integration, Prisma ORM schema (Patient, Report models), RAG service, AI Bridge service, and JWT auth middleware.
- **AI Service**: Implemented FastAPI with PyTorch/PIL CNN inference placeholder using random file-size logic.
- **Database**: PostgreSQL with `pgvector` extension orchestrated via Docker Compose.
- **Documentation**: Created initial `README.md` and `DEVELOPMENT_LOG.md`.

### Implementation decisions
1. **Multi-modal Fusion**: Gemini Flash chosen as primary reasoning engine — it handles both symptom text and the CNN's structured anomaly report in a single context window.
2. **Bengali Support**: Voice-to-text UI component included for regional localization.
3. **Safety First**: "Emergency" triage level triggers immediate first-aid protocol display and 999 hotline guidance.

### Known issues at end of session
- `client/Dockerfile`, `server/Dockerfile` were not generated — Docker Compose would fail.
- `client/public/index.html` and `client/src/index.js` were missing — React app would not start.
- All voice input was a hardcoded placeholder (no microphone access).
- All RAG context was 2-line mock data.
- CNN inference used random logic based on file size parity.
- `PriceTicker` showed 3 static hardcoded items.
- `@google/generative-ai` package was version `0.1.0` — incompatible with current Gemini models.

---

## Session 2 — Deployment Fixes & Docker Setup
**Date:** 2026-05-02

### Issues resolved

#### Missing Dockerfiles
- Created `client/Dockerfile` — Node.js 18 Alpine, runs `npm start` (react-scripts).
- Created `server/Dockerfile` — Node.js 18 Alpine, runs `npx prisma generate` then `npm start`.
- Created `client/.dockerignore` and `server/.dockerignore`.

#### Prisma version conflict
- **Root cause**: Running `npx prisma migrate dev` without first running `npm install` caused `npx` to download Prisma v7.8.0 (latest), which drops support for `url = env()` in schema files.
- **Fix**: Run `npm install` first inside `server/` to lock Prisma to v5.6.0 (project's declared version).
- Migration `20260502012611_init` applied successfully — `Patient` and `Report` tables created.

#### Environment variables
- Created `ai-health-system/.env` (root) for Docker Compose `GEMINI_API_KEY` substitution.
- Created `server/.env` with `DATABASE_URL` pointing to localhost for local Prisma migration runs.
- Note: `DATABASE_URL` uses `localhost:5432` for host-machine migrations; Docker Compose overrides this with `db:5432` internally.

#### Docker 502 Bad Gateway
- After initial `--build`, Docker Desktop threw 502 errors due to memory pressure from the 8.16 GB AI service image.
- **Fix**: Ran `docker-compose up -d` (without `--build`) after images were cached — all 4 containers started correctly.

#### Missing React entry files
- `client/public/index.html` — created standard CRA-compatible HTML shell.
- `client/src/index.js` — created ReactDOM root render entry point.

---

## Session 3 — Dependency & SDK Fixes
**Date:** 2026-05-02

### Issues resolved

#### Tailwind CSS version conflict
- `npm install` resolved `tailwindcss@4.2.4` (latest) which removed the standard PostCSS plugin interface.
- **Error**: `It looks like you're trying to use tailwindcss directly as a PostCSS plugin`.
- **Fix**: Pinned `tailwindcss` to `^3.3.5`, `postcss` to `^8.4.31`, `autoprefixer` to `^10.4.16` in `client/package.json`.
- Added `tailwind.config.js` with `content` glob for `./src/**/*.{js,jsx}`.
- Added `src/index.css` with `@tailwind base/components/utilities` directives, imported in `index.js`.

#### Missing `axios` in server
- **Error**: `Cannot find module 'axios'` — used in `aiBridge.service.js` but not declared in `server/package.json`.
- **Fix**: Added `"axios": "^1.6.2"` to `server/dependencies`.

#### Deprecated Gemini model
- **Error**: `[404 Not Found] models/gemini-1.5-flash is not found for API version v1`.
- **Root cause 1**: `@google/generative-ai@0.1.0` targets the old `v1` API endpoint.
- **Root cause 2**: `gemini-1.5-flash` has been fully decommissioned by Google (entire 1.x and 2.0 series deprecated as of May 2026).
- **Fix**: Updated `@google/generative-ai` to `"latest"` in `server/package.json`.
- Updated model string in `server/src/services/gemini.service.js` from `gemini-1.5-flash` → `gemini-2.5-flash` (current GA production model).

---

## Session 4 — Placeholder Replacement & Data Population
**Date:** 2026-05-02

### Voice input — real microphone integration
- **Problem**: `SymptomInput.jsx` appended a hardcoded Bengali string after a 2-second timeout. No microphone was ever accessed.
- **Fix**: Replaced with real **Web Speech API** implementation:
  - Uses `window.SpeechRecognition` / `window.webkitSpeechRecognition`.
  - Language selector: Bengali (`bn-BD`) and English (`en-US`).
  - Handles `not-allowed` error (mic permission denied) with user alert.
  - Proper cleanup on component unmount.
  - Visual "🔴 Listening..." indicator while recording.
- **Note**: Requires Chrome or Edge (Firefox has limited Web Speech API support).

### RAG service — real Bangladesh medical protocols
- **Problem**: `rag.service.js` returned 2 lines of mock context regardless of the query.
- **Fix**: Replaced with a comprehensive 60+ line constant containing real Bangladesh-adapted clinical protocols:
  - Dengue Fever (DGHS guidelines)
  - Typhoid Fever (WHO + IEDCR protocols)
  - Acute Respiratory Infection / Pneumonia (WHO ARI classification + NTCP)
  - Acute Diarrhoea / Cholera (WHO ORS Plan A/B/C + DGHS)
  - X-ray findings interpretation guide
  - Bangladesh emergency hotlines (999, IEDCR 16401, DGHS 16767)
- Added production upgrade path comment with pgvector SQL query example.

### Medicine price ticker — real scrolling data
- **Problem**: `PriceTicker.jsx` used `useState` with 3 static items and never called `setPrices`.
- **Fix**: Replaced with smooth auto-scrolling marquee using `useEffect` + `setInterval`:
  - 15 real Bangladesh medicines from `data/local_pharmacy_data.csv`.
  - Displays medicine name, price in BDT (৳), % change, and region.
  - Trend icons: `TrendingUp` (red for price increase), `TrendingDown` (green for decrease), `Minus` (neutral).
  - Seamless infinite scroll via duplicated item list.

### CNN inference — real model pipeline
- **Problem**: `cnn_inference.py` determined anomalies based on `len(image_bytes) % 2` — effectively random.
- **Fix**: Replaced with actual **ResNet-50 ImageNet inference**:
  - Loads `torchvision.models.resnet50(weights=ResNet50_Weights.IMAGENET1K_V1)`.
  - Standard ImageNet preprocessing pipeline (224×224, normalize).
  - Maps top softmax output index to named chest X-ray findings via heuristic label map.
  - Returns: `prediction`, `confidence`, `anomalies[]`, `model` name, and `disclaimer`.
  - Added production upgrade path with CheXNet/custom fine-tuned model instructions.
- **Important**: This is still a proxy model (ImageNet, not chest X-ray trained). Not medically validated.

### Medical protocol data files
- Added 3 new Bangladesh-specific protocol markdown files:
  - `data/medical_protocols/typhoid_protocol.md`
  - `data/medical_protocols/ari_pneumonia_protocol.md`
  - `data/medical_protocols/diarrhoea_cholera_protocol.md`
- Expanded `data/local_pharmacy_data.csv` from 5 to 20 medicines with full schema (name, base_price, current_price, region, change_pct, unit).

---

## Documentation Added
**Date:** 2026-05-02

| File | Purpose |
|---|---|
| `ai-health-system/DATA_COLLECTION_GUIDE.md` | What real-world data to collect, which files consume it, how to organise it |
| `Final/FRONTEND_MIGRATION_PLAN.md` | 9-step migration plan from current CRA placeholder to Joy's Vite+DaisyUI production frontend |
| `Final/PROJECT_GUIDE.md` | Complete architecture diagram, component list, local run guide, two hosting options (managed cloud + VPS with Nginx/SSL), security checklist |

---

## Current System Status

| Component | Status | Notes |
|---|---|---|
| PostgreSQL + pgvector | ✅ Running | Migrations applied |
| Node.js Server | ✅ Running | Gemini 2.5 Flash connected |
| FastAPI AI Service | ✅ Running | ResNet-50 proxy model |
| React Frontend | ✅ Running | Tailwind v3 styled |
| Gemini API | ✅ Connected | Requires `GEMINI_API_KEY` in `.env` |
| Bengali voice input | ✅ Real microphone | Chrome/Edge only |
| RAG context | ⚠️ Mock (rich) | Needs pgvector embeddings for production |
| CNN model | ⚠️ Proxy (ImageNet) | Needs fine-tuned chest X-ray model |
| Authentication | ❌ Not implemented | JWT middleware exists but no login routes |
| Real-time pricing | ❌ Static CSV | Needs pharmacy API or scheduled scraper |

---

## Remaining Future Steps

1. **Activate pgvector RAG**: Run `data/vector_scripts/embed_knowledge.py` after adding more protocol files. Update `rag.service.js` to perform real similarity search.
2. **CNN model fine-tuning**: Obtain NIH ChestX-ray14 or CheXpert dataset. Fine-tune ResNet-50. Store weights in `ai-service/app/models/xray_model.pth`.
3. **Authentication**: Implement `POST /api/auth/register` and `POST /api/auth/login` with JWT. Protect triage and report endpoints.
4. **Frontend migration**: Follow `Final/FRONTEND_MIGRATION_PLAN.md` to replace the current CRA placeholder with Joy's Vite+DaisyUI production UI.
5. **Real-time pricing**: Add `GET /api/pharmacy-prices` endpoint that serves live data from CSV or an external DGDA source.
6. **Doctor matching**: Implement doctor profile schema and `POST /api/doctors/match` endpoint for Emergency triage escalation.
7. **HTTPS + domain**: Follow `Final/PROJECT_GUIDE.md` Section 3 for live deployment with Nginx reverse proxy and Let's Encrypt SSL.
