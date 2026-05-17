# MediScan AI: Health Diagnostic System (Bangladesh)

MediScan AI is a state-of-the-art, multi-modal AI health triage system specifically tailored for the medical landscape of Bangladesh. It empowers users with fast, affordable, and evidence-based diagnostic support by combining image upload analysis with intelligent reasoning powered by Gemini 2.5 Flash.

## 🚀 Key Features
- **Multi-Modal Input**: Submit symptoms via natural language text, **Bengali voice commands**, or uploaded **medical scans** (JPEG/PNG/PDF — X-ray, MRI, CT, blood reports, prescriptions).
- **AI Triage System**: Automatically classifies cases into **Stable**, **Urgent**, or **Emergency** levels based on clinical severity.
- **RAG-Grounded Reasoning**: Uses Retrieval-Augmented Generation (currently mock context; upgrade path: pgvector similarity search) to ground AI responses in official **Bangladesh Medical Protocols** — 43 diseases covered across `data/medical_protocols/`.
- **CNN Image Diagnostics**: AI service analyses uploaded medical images and returns a prediction, confidence score, and detected anomalies. *(Current state: deterministic hash-based mock model — no PyTorch dependency. Upgrade path: ONNX-exported ResNet-50.)*
- **Secure Authentication**: Robust user sessions powered by **Better-Auth** and **MongoDB Atlas**.
- **Diagnostic History**: Persistent tracking of triage results and scan history stored in MongoDB via the Next.js `/api/history` route.

## 🏗️ Technical Architecture
- **Frontend**: Next.js 15 (React 19) + Tailwind CSS v4 + daisyUI v5.
- **Backend Orchestrator**: Node.js & Express with Prisma ORM + Helmet & CORS.
- **AI Microservice**: Python & FastAPI (CNN image inference, port 8000).
- **Primary Database**: PostgreSQL + `pgvector` (Patient & Report schema via Prisma).
- **Auth/History Database**: MongoDB Atlas (via Better-Auth adapter).
- **AI Engine**: **Gemini 2.5 Flash** (Triage Reasoning) & hash-based mock CNN (Vision, upgrade path → ResNet-50 ONNX).

## 🛠️ Quick Start (Local Development)

### Prerequisites
- **Docker Desktop** (Running)
- **Gemini API Key** (from [Google AI Studio](https://aistudio.google.com/app/apikey))

### Setup Steps
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Binary-Eclipse/Ai-Health-Diagnostic-System-spdd-Lab.git
   cd Final
   ```

2. **Configure Environment**:
   Create a `.env` file in the `Final/` root:
   ```env
   # Backend
   GEMINI_API_KEY="your_api_key"
   DATABASE_URL="postgresql://user:password@db:5432/health_db"
   AI_SERVICE_URL="http://ai-service:8000"

   # Frontend
   AUTH_DB_URI="mongodb://mongo:27017/Auth_db"
   BETTER_AUTH_SECRET="your_random_secret"
   BETTER_AUTH_URL="http://localhost:3000"
   NEXT_PUBLIC_AI_API_URL="http://localhost:5000/api"
   ```

3. **Launch with Docker**:
   ```bash
   docker-compose up --build
   ```

   To see verbose build progress:

   ```bash
   docker-compose build --progress=plain
   docker-compose up
   ```

   *To stop previous instances and restart with new changes:*
   ```bash
   docker-compose down
   docker-compose up -d --build
   ```

4. **Access the App**:
   - **Web UI**: http://localhost:3000
   - **Backend API**: http://localhost:5000
   - **AI Microservice**: http://localhost:8000
   - **AI Service Docs (Swagger)**: http://localhost:8000/docs

## 📂 Project Structure
```text
Final/
├── .env
├── .env.md
├── DATA_COLLECTION_GUIDE.md
├── DEVELOPMENT_LOG.md
├── FRONTEND_MIGRATION_PLAN.md
├── HOSTING_PLAN.md
├── PROJECT_GUIDE.md
├── README.md
├── VISUAL_SUMMARY_DIAGRAMS.md
├── ACADEMIC_FINAL_REPORT_REVISED.md
├── REPORT_INDEX_GUIDE.md
├── ai-health-system-run-guide.md
├── documentation.md
├── docker-compose.yml
├── seed.js
├── ai-service/
│   ├── Dockerfile
│   ├── requirements.txt               ← fastapi, uvicorn, python-multipart
│   └── app/
│       ├── main.py                    ← FastAPI app; exposes POST /diagnose-xray
│       └── processors/
│           └── cnn_inference.py       ← Mock hash-based CNN (no PyTorch)
├── client/
│   ├── Dockerfile
│   ├── .env.local
│   ├── package.json
│   └── src/
│       ├── proxy.js
│       ├── middleware.js
│       ├── assets/
│       │   ├── banner.jpg
│       │   ├── hero_img.jpg
│       │   └── logo.png
│       ├── lib/
│       │   ├── auth.js                ← Better-Auth + MongoDB adapter
│       │   ├── auth-client.js
│       │   ├── DiagnosticContext.js   ← Shared state: file + scanType
│       │   ├── loaddata.js
│       │   └── useTriage.js           ← Calls POST /api/triage, saves history
│       └── app/
│           ├── layout.js
│           ├── page.js                ← Landing / home page
│           ├── globals.css
│           ├── error.js
│           ├── loading.js
│           ├── not-found.js
│           ├── api/
│           │   ├── auth/[...all]/route.js
│           │   └── history/route.js   ← Saves triage results to MongoDB
│           ├── Authentication_pages/
│           │   └── page.jsx
│           ├── (DashOption)/          ← Protected dashboard route group
│           │   ├── layout.js
│           │   ├── loading.js
│           │   ├── Dash/page.jsx
│           │   ├── UploadScan/page.jsx ← Step 1: upload scan + select type
│           │   ├── SymptomScan/page.jsx← Step 2: symptom input + AI analysis
│           │   ├── MedicalReport/page.jsx
│           │   └── Profile/page.jsx
│           └── Components/
│               ├── Dashboard/
│               │   ├── Barchart.jsx
│               │   ├── Cards.jsx
│               │   ├── Graph.jsx
│               │   ├── Recentscan.jsx
│               │   ├── Score.jsx
│               │   └── sidebar.jsx
│               ├── Diagnose/
│               │   ├── SymptomInput.jsx ← Text + Bengali voice input
│               │   ├── TriageDisplay.jsx
│               │   └── XrayUpload.jsx
│               ├── Home/
│               │   ├── Footer/Foot.jsx
│               │   ├── Header/Header.jsx
│               │   └── Main/
│               │       ├── Card_sec_1.jsx
│               │       ├── Card_sec_2.jsx
│               │       └── Card_sec_3.jsx
│               └── Profile/
│                   └── ProfilePage.jsx
├── data/
│   ├── local_pharmacy_data.csv        ← Medicine pricing data (BDT, 6 regions)
│   └── medical_protocols/             ← 43 disease protocol .md files (RAG source)
│       ├── dengue_protocol.md
│       ├── typhoid_protocol.md
│       ├── tuberculosis_protocol.md
│       └── ... (40 more diseases)
└── server/
    ├── Dockerfile
    ├── package.json
    ├── prisma/
    │   ├── schema.prisma              ← Patient + Report models
    │   └── migrations/
    └── src/
        ├── index.js                   ← Express app; CORS, Helmet
        ├── api/
        │   ├── routes/triage.routes.js
        │   └── controllers/triage.controller.js ← Orchestrates RAG→Gemini→CNN
        └── services/
            ├── rag.service.js         ← Mock RAG context (upgrade: pgvector)
            ├── gemini.service.js      ← Gemini 2.5 Flash triage reasoning
            └── aiBridge.service.js    ← Forwards X-ray to FastAPI
```

## 🔄 Triage Request Flow
```
User (SymptomScan page)
  └─▶ POST /api/triage  (multipart: symptoms + optional scan file)
        └─▶ triage.controller.js
              ├─▶ aiBridge.service.js  → POST http://ai-service:8000/diagnose-xray
              ├─▶ rag.service.js       → Returns Bangladesh medical protocol context
              └─▶ gemini.service.js    → Gemini 2.5 Flash → JSON { triageLevel, assessment }
  ◀─ Response: { triage_level, assessment, cnn_analysis }
        └─▶ /api/history  (Next.js route) → MongoDB
```

## 📄 License
This project is licensed under the **MIT License**.

---
*Developed for the SPDD Lab — University Presentation Showcase.*
