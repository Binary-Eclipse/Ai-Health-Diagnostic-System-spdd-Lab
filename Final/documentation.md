# Software Requirements Specification (SRS) & Project Documentation
## MediScan AI: Health Diagnostic System (Bangladesh)

### 1. Objective
The primary objective of MediScan AI is to provide fast, affordable, and accurate first-level diagnostic support.
- Provide early health guidance before an in-person doctor visit.
- Make healthcare accessible and low-cost for all demographics.
- Support rural and underserved areas with limited access to specialists.
- Reduce hospital overload by filtering and classifying basic and non-urgent cases early.

### 2. Used Tools
**Frontend:**
- Next.js 15 (React 19)
- Tailwind CSS v4 & daisyUI v5
- Lucide React (icon library)
- Axios (HTTP client)

**Backend & Microservices:**
- Node.js & Express (Main Orchestrator — port 5000)
- Helmet & CORS middleware (security)
- Multer (multipart file handling)
- Prisma ORM
- Python & FastAPI (AI Microservice for CNN Inference — port 8000)

**Databases:**
- PostgreSQL + `pgvector` (Primary Database — Patient & Report schema via Prisma)
- MongoDB Atlas (Authentication & Diagnostic History via Better-Auth)

**AI & Machine Learning:**
- **Gemini 2.5 Flash** (Diagnostic Triage Reasoning — bilingual English/Bengali output)
- **Mock Hash-Based CNN** (Current image inference — deterministic pseudo-random results based on MD5 hash of uploaded image; no PyTorch dependency)
- **RAG (Retrieval-Augmented Generation)** — Currently mock context drawn from Bangladesh Medical Protocols; 43 disease protocol files in `data/medical_protocols/`. Upgrade path: embed via `data/vector_scripts/embed_knowledge.py` into pgvector.

**Infrastructure:**
- Docker & Docker Compose (5-service containerised stack)
- Better-Auth (email/password authentication with MongoDB adapter)

### 3. Implemented Features
- **Multi-Modal Input:** Submit symptoms via natural language text, Bengali voice commands (Web Speech API, Chrome/Edge), or uploaded medical scans (JPEG/PNG/PDF — X-ray, MRI, CT, blood test reports, prescriptions up to 10 MB).
- **Two-Step Diagnostic Flow:** Upload a scan via `UploadScan` page → carry it forward via shared `DiagnosticContext` → combine with symptom input on `SymptomScan` page for a unified triage call.
- **AI Triage System:** Automatically classifies cases into Stable, Urgent, or Emergency levels based on clinical severity. Returns bilingual reasoning (English + Bengali) and emergency first-aid steps when applicable.
- **RAG-Grounded Reasoning:** Uses 43 medical protocol markdown files covering diseases prevalent in Bangladesh (Dengue, Typhoid, Pneumonia, Cholera, Malaria, Tuberculosis, Diabetes, and more) as the knowledge base for AI context. Currently served as mock context; pgvector upgrade path is documented.
- **CNN Image Diagnostics:** AI microservice (FastAPI) accepts uploaded images and returns a `prediction`, `confidence`, and list of `anomalies` (Consolidation, Pleural Effusion, Cardiomegaly, Nodule). Current model is a lightweight mock; real ResNet-50 / ONNX weights can be dropped in at `ai-service/app/models/`.
- **Secure Authentication & History:** Email/password registration and login via Better-Auth. All triage results are automatically saved to MongoDB history via the `/api/history` Next.js route immediately after each diagnosis.
- **Dashboard & Analytics:** Visual dashboard with bar charts, health score card, activity graph, and a Recent Scans table populated from history.
- **Profile Page:** Displays authenticated user details.

### 4. Advantage
- **Cost-Effective:** Offers a free basic diagnosis which saves time and money.
- **User-Friendly:** Simple, intuitive interface with Bengali language support, ensuring no prior medical knowledge is required to use the platform.
- **Localized Focus:** Tailored for the medical landscape of Bangladesh, specifically focusing on prevalent local diseases like Dengue, Malaria, Typhoid, and Cholera.
- **Instant Triage:** Reduces waiting times by providing immediate triage results and determining whether an emergency visit is necessary.
- **Lightweight AI Footprint:** The current mock CNN requires no heavy ML libraries, making the Docker image build fast and the service deployable on minimal-RAM free hosting tiers.

### 5. Business Model
The project adopts a scalable, freemium business model tailored for both individual users and healthcare businesses:
- **Free Tier:**
  - Basic symptom checker and preliminary triage prediction.
  - Limited history access.
- **Paid Features (B2C & B2B):**
  - **Per Scan Analysis:** Users pay a small fee per advanced medical report or image scan analyzed by the AI.
  - **Premium Subscription:** Monthly subscription offering advanced health insights, detailed analytical reports, and comprehensive history tracking.
  - **Pharmacy Subscription Model:** B2B integration providing the system to local pharmacies for a monthly fee. Pharmacies can then offer diagnostic services to walk-in customers and earn revenue.

### 6. Future Implementation
- **Real RAG:** Run `embed_knowledge.py` to chunk, embed, and store all 43 protocol files in pgvector. Replace the mock in `rag.service.js` with a similarity-search query (`embedding <-> queryVector`).
- **Real CNN Model:** Fine-tune ResNet-50 (or MobileNetV3 for lighter deployments) on a labelled chest X-ray dataset (NIH ChestX-ray14, CheXpert, or Bangladeshi hospital data). Export as ONNX and drop into `ai-service/app/models/xray_model.onnx`.
- **Advanced NLP & Chat:** Fully conversational, chat-based symptom input.
- **Enhanced Voice Support:** Deeper integration for native Bengali voice input across the entire platform.
- **Expanded Medical Imaging:** Scale CNN inference to support MRI, CT scans, and pathology slides.
- **Emergency Alert System:** Automated SOS and alert dispatch to nearest hospitals for critical Emergency-level cases.
- **Offline / Low-Internet Mode:** A lightweight mobile version capable of basic triage without continuous internet access.
- **Wearable Device Integration:** Connect with smartwatches to pull real-time health metrics (heart rate, SpO2) into the diagnostic pipeline.
- **Doctor Suggestion & Scheduling:** Suggest relevant specialists and nearby healthcare options based on triage results and geographic region.

### 7. What We Face & Learn In Short
- **Complex System Integration:** Learned to connect a Next.js frontend with a dual-backend architecture (Node.js for orchestration, Python FastAPI for AI) across Docker containers.
- **RAG Architecture:** Faced the challenge of accurately serving medical context. Understood how to chunk, vectorise, and query clinical text — designed the pgvector upgrade path even though the current system uses a rich mock.
- **Mock-First AI Development:** Discovered the value of building a working end-to-end pipeline with lightweight mocks (hash-based CNN, hardcoded RAG context) before plugging in heavy ML models, allowing fast iteration and deployment on free tiers.
- **Handling Multi-Modal Data:** Overcame difficulties in processing both text-based symptoms and image uploads concurrently — using `multipart/form-data`, `multer`, and a shared `DiagnosticContext` to pass the file across pages.
- **Deployment & Orchestration:** Gained hands-on experience containerising a 5-service system with Docker Compose and managing multiple heterogeneous databases (PostgreSQL & MongoDB).
- **Security Hardening:** Applied CORS allowlisting, Helmet headers, and environment variable management across a multi-service Docker stack.

### 8. Current Deployment State
| Service | Status |
|---|---|
| Frontend (Vercel) | Live at `https://mediscan-weld.vercel.app` |
| Backend (Node.js) | Docker / Railway |
| AI Service (FastAPI) | Docker / Hugging Face Spaces |
| PostgreSQL + pgvector | Docker / Railway Postgres |
| MongoDB | Docker / MongoDB Atlas |

### 9. Conclusion
MediScan AI serves as a vital stepping stone toward democratizing healthcare in Bangladesh. By combining an intuitive interface with powerful AI models and localized medical protocols, the system successfully bridges the gap between patients and preliminary medical triage. The mock-first architecture allows a fully functional, deployable product today, with a clear upgrade path to production-grade RAG and CNN inference. As the platform scales through its proposed business model and future feature implementations, it holds the potential to significantly alleviate the burden on the traditional healthcare infrastructure while providing life-saving early detection.
