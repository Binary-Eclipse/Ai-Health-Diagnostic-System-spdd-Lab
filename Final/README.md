# MediScan AI: Health Diagnostic System (Bangladesh)

MediScan AI is a state-of-the-art, multi-modal AI health triage system specifically tailored for the medical landscape of Bangladesh. It empowers users with fast, affordable, and evidence-based diagnostic support by combining advanced image recognition (CNN) with intelligent reasoning (Gemini 1.5 Flash).

## 🚀 Key Features
- **Multi-Modal Input**: Submit symptoms via natural language text, **Bengali voice commands**, or uploaded **Chest X-rays** (JPEG/PNG).
- **AI Triage System**: Automatically classifies cases into **Stable**, **Urgent**, or **Emergency** levels based on clinical severity.
- **RAG-Grounded Reasoning**: Uses Retrieval-Augmented Generation to ground AI responses in official **Bangladesh Medical Protocols** (Dengue, Typhoid, Pneumonia, etc.).
- **CNN Image Diagnostics**: Utilizes a ResNet-50 architecture to detect anomalies in medical scans with high precision.
- **Secure Authentication**: Robust user sessions and history management powered by **Better-Auth** and **MongoDB**.
- **Diagnostic History**: Persistent tracking of health scans and triage results for long-term health monitoring.

## 🏗️ Technical Architecture
- **Frontend**: Next.js 15 (React 19) + Tailwind CSS v4 + daisyUI v5.
- **Backend Orchestrator**: Node.js & Express with Prisma ORM.
- **AI Microservice**: Python & FastAPI (CNN Inference via ONNX/PyTorch).
- **Primary Database**: PostgreSQL + `pgvector` (for Medical Protocol RAG).
- **Auth/History Database**: MongoDB Atlas.
- **AI Engine**: Gemini 1.5 Flash (Reasoning) & ResNet-50 (Vision).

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

   to see progress:

   ```bash
   docker-compose build --progress=plain
   docker-compose up
   ```

   *To stop previous instances and restart with new changes, run:*
   ```bash
   docker-compose down
   docker-compose up -d --build
   ```

4. **Access the App**:
   - **Web UI**: http://localhost:3000
   - **Backend API**: http://localhost:5000
   - **AI Microservice**: http://localhost:8000

## 📂 Project Structure
```text
├── .env
├── .env.md
├── DATA_COLLECTION_GUIDE.md
├── DEVELOPMENT_LOG.md
├── FRONTEND_MIGRATION_PLAN.md
├── HOSTING_PLAN.md
├── PROJECT_GUIDE.md
├── README.md
├── ai-health-system-run-guide.md
├── ai-service
│   ├── Dockerfile
│   ├── app
│   │   ├── main.py
│   │   └── processors
│   │       └── cnn_inference.py
│   └── requirements.txt
├── client
│   ├── .dockerignore
│   ├── .env.example
│   ├── .env.local
│   ├── .gitignore
│   ├── Dockerfile
│   ├── README.md
│   ├── eslint.config.mjs
│   ├── jsconfig.json
│   ├── next.config.mjs
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.mjs
│   ├── public
│   │   ├── file.svg
│   │   ├── globe.svg
│   │   ├── next.svg
│   │   ├── vercel.svg
│   │   └── window.svg
│   └── src
│       ├── app
│       │   ├── (DashOption)
│       │   │   ├── Dash
│       │   │   │   └── page.jsx
│       │   │   ├── Diagnose
│       │   │   │   └── page.jsx
│       │   │   ├── MedicalReport
│       │   │   │   └── page.jsx
│       │   │   ├── Profile
│       │   │   │   └── page.jsx
│       │   │   ├── SymptomScan
│       │   │   │   └── page.jsx
│       │   │   ├── UploadScan
│       │   │   │   └── page.jsx
│       │   │   ├── layout.js
│       │   │   └── loading.js
│       │   ├── Authentication_pages
│       │   │   └── page.jsx
│       │   ├── Components
│       │   │   ├── Dashboard
│       │   │   │   ├── Barchart.jsx
│       │   │   │   ├── Cards.jsx
│       │   │   │   ├── Graph.jsx
│       │   │   │   ├── Recentscan.jsx
│       │   │   │   ├── Score.jsx
│       │   │   │   └── sidebar.jsx
│       │   │   ├── Diagnose
│       │   │   │   ├── SymptomInput.jsx
│       │   │   │   ├── TriageDisplay.jsx
│       │   │   │   └── XrayUpload.jsx
│       │   │   └── Home
│       │   │       ├── Footer
│       │   │       │   └── Foot.jsx
│       │   │       ├── Header
│       │   │       │   └── Header.jsx
│       │   │       └── Main
│       │   │           ├── Card_sec_1.jsx
│       │   │           ├── Card_sec_2.jsx
│       │   │           └── Card_sec_3.jsx
│       │   ├── api
│       │   │   ├── auth
│       │   │   │   └── [...all]
│       │   │   │       └── route.js
│       │   │   └── history
│       │   │       └── route.js
│       │   ├── db
│       │   │   ├── dashboard.json
│       │   │   ├── main_c_1.json
│       │   │   ├── main_c_2.json
│       │   │   ├── main_c_3.json
│       │   │   └── recentscan.json
│       │   ├── error.js
│       │   ├── globals.css
│       │   ├── layout.js
│       │   ├── loading.js
│       │   ├── not-found.js
│       │   └── page.js
│       ├── assets
│       │   ├── banner.jpg
│       │   ├── hero_img.jpg
│       │   └── logo.png
│       ├── lib
│       │   ├── auth-client.js
│       │   ├── auth.js
│       │   ├── loaddata.js
│       │   └── useTriage.js
│       └── middleware.js
├── data
│   ├── local_pharmacy_data.csv
│   └── medical_protocols
│       ├── acne_protocol.md
│       ├── aids_protocol.md
│       ├── alcoholic_hepatitis_protocol.md
│       ├── allergy_protocol.md
│       ├── ari_pneumonia_protocol.md
│       ├── arthritis_protocol.md
│       ├── bronchial_asthma_protocol.md
│       ├── cervical_spondylosis_protocol.md
│       ├── chicken_pox_protocol.md
│       ├── chronic_cholestasis_protocol.md
│       ├── common_cold_protocol.md
│       ├── dengue_protocol.md
│       ├── diabetes_protocol.md
│       ├── diarrhoea_cholera_protocol.md
│       ├── dimorphic_hemmorhoidspiles_protocol.md
│       ├── drug_reaction_protocol.md
│       ├── fungal_infection_protocol.md
│       ├── gastroenteritis_protocol.md
│       ├── gerd_protocol.md
│       ├── heart_attack_protocol.md
│       ├── hepatitis_a_protocol.md
│       ├── hepatitis_b_protocol.md
│       ├── hepatitis_c_protocol.md
│       ├── hepatitis_d_protocol.md
│       ├── hepatitis_e_protocol.md
│       ├── hypertension_protocol.md
│       ├── hyperthyroidism_protocol.md
│       ├── hypoglycemia_protocol.md
│       ├── hypothyroidism_protocol.md
│       ├── impetigo_protocol.md
│       ├── jaundice_protocol.md
│       ├── malaria_protocol.md
│       ├── migraine_protocol.md
│       ├── osteoarthristis_protocol.md
│       ├── paralysis_brain_hemorrhage_protocol.md
│       ├── peptic_ulcer_diseae_protocol.md
│       ├── pneumonia_protocol.md
│       ├── psoriasis_protocol.md
│       ├── tuberculosis_protocol.md
│       ├── typhoid_protocol.md
│       ├── urinary_tract_infection_protocol.md
│       ├── varicose_veins_protocol.md
│       └── vertigo_paroymsal_positional_vertigo_protocol.md
├── docker-compose.yml
├── package-lock.json
├── prompt_summary_1_to_11.md
├── seed.js
└── server
    ├── .dockerignore
    ├── .env
    ├── .env.example
    ├── Dockerfile
    ├── package-lock.json
    ├── package.json
    ├── prisma
    │   ├── migrations
    │   │   ├── 20260502012611_init
    │   │   │   └── migration.sql
    │   │   └── migration_lock.toml
    │   └── schema.prisma
    └── src
        ├── api
        │   ├── controllers
        │   │   └── triage.controller.js
        │   └── routes
        │       └── triage.routes.js
        ├── index.js
        └── services
            ├── aiBridge.service.js
            ├── gemini.service.js
            └── rag.service.js
```

## 📄 License
This project is licensed under the **MIT License**.

---
*Developed for the SPDD Lab — University Presentation Showcase.*
