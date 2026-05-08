# AI Health Diagnostic System (Bangladesh)

A multi-modal AI health triage system designed for the Bangladesh region, utilizing CNN for X-ray analysis and Gemini 1.5 Flash for RAG-grounded diagnosis.

## Architecture
- **Frontend**: React (Mobile-first)
- **Orchestrator**: Node.js/Express
- **AI Service**: Python/FastAPI (CNN Inference)
- **Database**: PostgreSQL + `pgvector`
- **AI Engine**: Gemini 1.5 Flash

## Setup
1. Clone the repository.
2. Add your `GEMINI_API_KEY` to `server/.env`.
3. Run `docker-compose up --build`.

## API Endpoints
- `POST /api/triage`: Submit text/voice/image for analysis.
- `GET /api/pharmacy/prices`: Get medicine price ticker data.
- `POST /api/ai/diagnose-xray`: (Internal) Python CNN endpoint.

## License
MIT
