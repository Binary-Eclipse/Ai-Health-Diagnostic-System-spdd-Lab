# MediScan AI: Project Visual Summary & Diagrams
## Academic Report Appendix - Figures & Diagrams

---

## Table of Contents
1. [System Architecture Visuals](#1-system-architecture-visuals)
2. [UML Diagrams](#2-uml-diagrams)
3. [Data Flow Diagrams](#3-data-flow-diagrams)
4. [Project Screenshots](#4-project-screenshots)
5. [Development Timeline](#5-development-timeline)
6. [Deployment Architecture](#6-deployment-architecture)

---

## 1. System Architecture Visuals

### Figure 1.1: High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    MEDISCAN AI SYSTEM ARCHITECTURE              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              USER TIER (Client Layer)                    │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │   Next.js 15 + React 19 + Tailwind CSS v4 Frontend   │ │  │
│  │  │   - Symptom Input (Text, Voice)                      │ │  │
│  │  │   - Medical Image Upload Interface                   │ │  │
│  │  │   - Triage Results Display                           │ │  │
│  │  │   - User History Dashboard                           │ │  │
│  │  │   Port: 3000                                         │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│           │                            │                        │
│           └──────────────┬─────────────┘                        │
│                          │ HTTP/REST                            │
│                          ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │        APPLICATION TIER (Orchestrator Layer)             │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │   Node.js 18 + Express + Prisma ORM                  │ │  │
│  │  │   - API Gateway (RESTful endpoints)                  │ │  │
│  │  │   - Authentication & JWT Middleware                 │ │  │
│  │  │   - RAG Service (Medical Protocol Retrieval)         │ │  │
│  │  │   - AI Bridge (Gemini API Integration)               │ │  │
│  │  │   - Triage Logic & Classification                    │ │  │
│  │  │   - Healthcare Provider Matching                     │ │  │
│  │  │   Port: 5000                                         │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│           │                            │                        │
│           ├────────────────┬───────────┤                        │
│           │                │           │                        │
│           ▼                ▼           ▼                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │         DATA TIER (Storage & Services Layer)             │  │
│  │                                                          │  │
│  │  ┌────────────────────┐  ┌────────────────────────────┐ │  │
│  │  │  PostgreSQL + pgvector  │ │  MongoDB Atlas             │ │  │
│  │  │  (Primary Database)     │ │  (Auth Database)           │ │  │
│  │  │  - Patient records      │ │  - User sessions           │ │  │
│  │  │  - Medical reports      │ │  - Diagnostic history      │ │  │
│  │  │  - RAG embeddings       │ │  - User preferences        │ │  │
│  │  │  - Healthcare data      │ │  - Medication data         │ │  │
│  │  │  Port: 5432            │ │  Port: 27017 (external)    │ │  │
│  │  └────────────────────┘  └────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          │                                       │
└──────────────────────────┼───────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌─────────────────┐ ┌──────────────────┐ ┌────────────────┐
│   AI SERVICE    │ │  GOOGLE GEMINI   │ │  EXTERNAL APIs │
│  (Microservice) │ │   API (Cloud)    │ │  - Hospitals   │
│                 │ │                  │ │  - Pharmacies  │
│ Python 3.9      │ │ - Reasoning      │ │  - Maps/Geo    │
│ FastAPI         │ │ - Summarization  │ │                │
│ PyTorch/ONNX    │ │                  │ │                │
│ ResNet-50 CNN   │ │ v2.5 Flash       │ │                │
│ Port: 8000      │ │ (GA Production)  │ │                │
└─────────────────┘ └──────────────────┘ └────────────────┘
```

### Figure 1.2: Multi-Modal Diagnostic Input Flow

```
User Input
    │
    ├─────────────────────────────┐
    │                             │
    ▼                             ▼
┌──────────────┐          ┌──────────────────┐
│  Text Input  │          │  Voice Input     │
│  "Fever,     │          │  (Bengali/English)
│   Cough"     │          │  Web Speech API  │
└──────┬───────┘          └────────┬─────────┘
       │                          │
       │                          ▼
       │                    ┌────────────────┐
       │                    │ Speech-to-Text │
       │                    │ Transcription  │
       │                    └────────┬───────┘
       │                            │
       ├────────────┬───────────────┤
       │            │               │
       │            ▼               ▼
       │      ┌──────────────┐ ┌────────────────┐
       └─────▶│  Text Input  │ │ Image Upload   │
              │  Processing  │ │ (JPEG/PNG)     │
              └──────┬───────┘ └────────┬───────┘
                     │                  │
                     │                  ▼
                     │          ┌──────────────────┐
                     │          │ CNN Preprocessing│
                     │          │ - Resize to 224x224
                     │          │ - Normalize      │
                     │          └────────┬─────────┘
                     │                   │
                     └───────────┬───────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │  Data Validation │
                        │  & Sanitization  │
                        └────────┬─────────┘
                                 │
                                 ▼
                        POST /api/diagnosis/*
                                 │
                                 ▼
                        ┌──────────────────┐
                        │  Backend Server  │
                        │  (Express.js)    │
                        └────────┬─────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
                    ▼                         ▼
            ┌──────────────────┐   ┌─────────────────┐
            │  RAG Retrieval   │   │  CNN Inference  │
            │  (pgvector)      │   │  (ai-service)   │
            │  - Query embed   │   │  Port: 8000     │
            │  - Search top-K  │   │  - Forward pass │
            │  - Get context   │   │  - Get findings │
            └────────┬─────────┘   └────────┬────────┘
                     │                      │
                     └──────────┬───────────┘
                                │
                                ▼
                        ┌──────────────────┐
                        │ Gemini LLM       │
                        │ Reasoning        │
                        │ (Google Cloud)   │
                        └────────┬─────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │ Response         │
                        │ Generation       │
                        │ - Triage Level   │
                        │ - Findings       │
                        │ - Recommendations│
                        └────────┬─────────┘
                                 │
                                 ▼
                        POST Response to Client
                                 │
                                 ▼
                        Frontend Renders Results
```

---

## 2. UML Diagrams

### Figure 2.1: Use Case Diagram

```mermaid
graph TD
    Patient["👤 Patient"]
    Doctor["👨‍⚕️ Doctor/Specialist"]
    Admin["⚙️ Administrator"]
    AI_System["🤖 AI System"]

    Patient -->|Submit Symptoms| UC1["Enter Text/Voice/Image"]
    Patient -->|Request Diagnosis| UC2["View Triage Results"]
    Patient -->|Track Health| UC3["View History"]
    Patient -->|Check Prices| UC4["View Medicine Prices"]

    Doctor -->|Manage Schedule| UC5["Manage Appointments"]
    Doctor -->|Review Cases| UC6["Review Patient Reports"]

    Admin -->|Monitor System| UC7["View Public Health Dashboard"]

    UC1 -.->|Inputs| AI_System
    UC2 -.->|Outputs| AI_System
    UC3 -.->|Queries| AI_System
    UC4 -.->|Data| AI_System
    UC5 -.->|Manages| AI_System
    UC6 -.->|Reviews| AI_System
    UC7 -.->|Analytics| AI_System

    style Patient fill:#e1f5e1
    style Doctor fill:#e1e5f5
    style Admin fill:#f5e1e1
    style AI_System fill:#fff4e1
```

### Figure 2.2: Class Diagram

```
┌─────────────────┐
│      User       │
├─────────────────┤
│- id: UUID       │
│- email: string  │
│- password_hash  │
│- name: string   │
│- phone: string  │
├─────────────────┤
│+ login()        │
│+ logout()       │
└────────┬────────┘
         │
         ├──────────────┬──────────────┐
         │              │              │
         ▼              ▼              ▼
    ┌────────┐    ┌────────┐    ┌────────┐
    │Patient │    │ Doctor │    │ Admin  │
    ├────────┤    ├────────┤    ├────────┤
    │- age   │    │- spec  │    │- dept  │
    │- gender│    │- license    │        │
    └────────┘    └────────┘    └────────┘

┌──────────────────────┐
│ DiagnosticRequest    │
├──────────────────────┤
│- id: UUID            │
│- timestamp: DateTime │
│- status: string      │
│- triage_level: enum  │
├──────────────────────┤
│+ process(): void     │
│+ update(): void      │
└──────────────────────┘

┌──────────────────────┐
│ MedicalProtocol      │
├──────────────────────┤
│- disease_name: string
│- protocol_text: text │
│- embedding: vector   │
│- keywords: string[]  │
└──────────────────────┘

        Made by Patient: DiagnosticRequest
        DiagnosticRequest analyzed by: Model
        DiagnosticRequest generates: Report
        DiagnosticRequest consults: Doctor
        DiagnosticRequest suggests: Medicine
```

### Figure 2.3: Activity Diagram

```
                    START
                      │
                      ▼
            ┌──────────────────────┐
            │  User Enters Input   │
            └────┬─────────────────┘
                 │
         ┌───────┼───────┐
         │       │       │
         ▼       ▼       ▼
      ┌────┐  ┌────┐  ┌─────┐
      │Text│  │Voice   │Image│
      └─┬──┘  └─┬──┘  └──┬──┘
        │       │        │
        │       ▼        │
        │   ┌───────┐    │
        │   │Speech │    │
        │   │ to    │    │
        │   │ Text  │    │
        │   └───┬───┘    │
        └───┬───┴───┬────┘
            │
            ▼
       ┌─────────────┐
       │Data Fusion  │
       │& Processing │
       └──────┬──────┘
              │
              ▼
       ┌─────────────┐
       │  AI Triage  │
       │Classification
       └──────┬──────┘
              │
              ▼
       ┌─────────────────┐
       │Classification  │
       └┬────────────┬───┘
        │            │
        ├────┬───────┤
        │    │       │
        ▼    ▼       ▼
    ┌───┐ ┌──┐ ┌───┐
    │S  │ │U │ │E  │
    │t  │ │r │ │m  │
    │a  │ │g │ │e  │
    │b  │ │e │ │r  │
    │l  │ │n │ │g  │
    │e  │ │t │ │e  │
    └─┬─┘ └─┬┘ └─┬─┘
      │     │    │
      ▼     ▼    ▼
   ┌───────────────────────┐
   │ Generate & Display    │
   │ Triage Results        │
   └───────────┬───────────┘
               │
               ▼
            [END]
```

---

## 3. Data Flow Diagrams

### Figure 3.1: Triage Classification Flow

```
                    Patient Query
                          │
                          ▼
                 ┌────────────────────┐
                 │  Symptom Analysis  │
                 │  - Tokenize text   │
                 │  - Extract keywords│
                 │  - Spell correction│
                 └────────┬───────────┘
                          │
                          ▼
         ┌────────────────────────────────────┐
         │ Search Medical Protocols (RAG)    │
         │ - Generate embedding               │
         │ - pgvector similarity search       │
         │ - Retrieve top-5 protocols         │
         └────────┬───────────────────────────┘
                  │
                  ▼
    ┌─────────────────────────────────┐
    │ Construct Gemini Prompt         │
    │ - Symptoms                      │
    │ - Medical context (RAG)         │
    │ - CNN findings (if image)       │
    │ - Triage guidelines             │
    └────────┬────────────────────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │ Gemini 2.5 Flash LLM            │
    │ - Analyze input                 │
    │ - Apply triage logic            │
    │ - Generate explanation          │
    └────────┬────────────────────────┘
             │
    ┌────────┴────────┬────────────────┐
    │                 │                │
    ▼                 ▼                ▼
┌────────┐      ┌────────┐      ┌──────────┐
│STABLE  │      │URGENT  │      │EMERGENCY │
├────────┤      ├────────┤      ├──────────┤
│Home    │      │Doctor  │      │Hospital  │
│care    │      │visit   │      │999 call  │
│guidance│      │soon    │      │NOW       │
└────────┘      └────────┘      └──────────┘
    │                │                │
    └────────────────┴────────────────┘
                     │
                     ▼
         ┌──────────────────────┐
         │ Generate Response    │
         │ - Triage level       │
         │ - Findings           │
         │ - Recommendations    │
         │ - Hotline numbers    │
         │ - Provider matches   │
         └──────────┬───────────┘
                    │
                    ▼
           Return to Client
```

### Figure 3.2: CNN Image Inference Flow

```
                 Image Upload
                      │
                      ▼
         ┌────────────────────────┐
         │ Client Validation      │
         │ - File type check      │
         │ - Size limit (10MB)    │
         │ - Dimension check      │
         └────────┬───────────────┘
                  │
                  ▼
         POST /api/diagnosis/image
                  │
                  ▼
         ┌────────────────────────┐
         │ Server Validation      │
         │ - Auth check (JWT)     │
         │ - Virus scan           │
         │ - Format verify        │
         └────────┬───────────────┘
                  │
                  ▼
    ┌─────────────────────────────┐
    │ AI Service (Port: 8000)     │
    │ - Receive image             │
    │ - Load model (ResNet-50)    │
    │ - Preprocess (224x224)      │
    │ - Normalize (ImageNet stats)│
    └────────┬────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ CNN Forward Pass               │
    │ - Extract features (layer 4)   │
    │ - Classification head          │
    │ - Softmax probabilities        │
    └────────┬─────────────────────┘
             │
             ▼
    ┌────────────────────────────────┐
    │ Post-Processing                │
    │ - Get top prediction           │
    │ - Calculate confidence         │
    │ - Map to chest X-ray findings  │
    │ - Interpret results            │
    └────────┬─────────────────────┘
             │
    ┌────────┴───────────────────┐
    │                            │
    ▼                            ▼
┌──────────────┐        ┌────────────────┐
│ AI Response  │        │ Disclaimer     │
├──────────────┤        ├────────────────┤
│prediction    │        │Not medically   │
│confidence    │        │validated       │
│anomalies[]   │        │For triage only │
│severity      │        │                │
└──────────────┘        └────────────────┘
    │                            │
    └────────────┬───────────────┘
                 │
                 ▼
      ┌──────────────────────┐
      │ Integrate with Gemini│
      │ Add to diagnostic    │
      │ context              │
      └──────────┬───────────┘
                 │
                 ▼
      Return Enhanced Diagnosis
```

---

## 4. Project Screenshots

### Screenshot 1: Landing Page / Home Screen
```
┌────────────────────────────────────────────────────┐
│         MEDISCAN AI - Health Diagnostic System    │
├────────────────────────────────────────────────────┤
│                                                    │
│               🏥 Welcome to MediScan AI            │
│                                                    │
│   Fast, Affordable AI-Powered Health Diagnosis    │
│         Available 24/7 in Bengali & English       │
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │  [Get Started Now] [Learn More]             │  │
│  └─────────────────────────────────────────────┘  │
│                                                    │
│  ─────── How It Works ───────                     │
│  1️⃣  Submit Symptoms (Text/Voice/Image)           │
│  2️⃣  AI Analyzes & Classifies                     │
│  3️⃣  Get Triage Results & Recommendations        │
│                                                    │
│  ─────── Key Features ───────                     │
│  ✅ Multi-Modal Input (Bengali Support)           │
│  ✅ AI Triage Classification                      │
│  ✅ Medical Protocol Grounding                    │
│  ✅ X-Ray Analysis & Doctor Matching              │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Screenshot 2: Symptom Input Page
```
┌────────────────────────────────────────────────────┐
│                 SYMPTOM CHECKER                   │
├────────────────────────────────────────────────────┤
│                                                    │
│  ┌─ Input Method ─────────────────────────────┐  │
│  │ [📝 Text] [🎤 Voice] [📷 Image]            │  │
│  └────────────────────────────────────────────┘  │
│                                                    │
│  Language: [English ▼] [বাংলা]                   │
│                                                    │
│  ┌────────────────────────────────────────────┐  │
│  │ Describe your symptoms...                  │  │
│  │                                            │  │
│  │ I have fever, cough, and fatigue for      │  │
│  │ 3 days. Temperature is 39°C.              │  │
│  │                                            │  │
│  │ Character count: 85/500                   │  │
│  └────────────────────────────────────────────┘  │
│                                                    │
│  ┌─────────────────────────────────────────────┐ │
│  │ [🎤 Speak in Bengali]  [📤 Upload X-ray]  │ │
│  │ [🔍 Analyze]                               │ │
│  └─────────────────────────────────────────────┘ │
│                                                    │
│  ⚠️  Disclaimer: For preliminary screening only.  │
│      Always consult a qualified healthcare        │
│      provider for definitive diagnosis.          │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Screenshot 3: Triage Results Page
```
┌────────────────────────────────────────────────────┐
│                 DIAGNOSIS RESULTS                 │
├────────────────────────────────────────────────────┤
│                                                    │
│           ╔════════════════════════╗              │
│           ║   🔴 URGENT CASE 🔴   ║              │
│           ║   Confidence: 87%      ║              │
│           ╚════════════════════════╝              │
│                                                    │
│  ✓ Likely Conditions:                            │
│    1. Acute Respiratory Infection (92%)          │
│    2. Influenza (78%)                            │
│    3. Bronchitis (65%)                           │
│                                                    │
│  ✓ Recommended Actions:                          │
│    ☐ Drink plenty of fluids                      │
│    ☐ Take fever reducer (Paracetamol)            │
│    ☐ See a doctor SAME DAY                       │
│    ☐ Perform COVID test if available            │
│                                                    │
│  ⚠️  Warning Signs - Go to ER Immediately:       │
│    • Difficulty breathing                        │
│    • Chest pain                                  │
│    • Persistent high fever (>40°C)              │
│                                                    │
│  📱 Nearby Healthcare Providers:                  │
│    ┌──────────────────────────────────────────┐ │
│    │ 1. Dhaka Medical College Hospital        │ │
│    │    Distance: 3.2 km | Rating: 4.7/5      │ │
│    │    Speciality: Respiratory                │ │
│    │    [View Details] [Book Appointment]     │ │
│    │                                           │ │
│    │ 2. Apollo Hospital Gulshan                │ │
│    │    Distance: 5.1 km | Rating: 4.9/5      │ │
│    │    [View Details] [Book Appointment]     │ │
│    └──────────────────────────────────────────┘ │
│                                                    │
│  🚨 Emergency Hotlines:                           │
│    • Ambulance: 999                              │
│    • IEDCR: 16401 (Infectious Diseases)         │
│                                                    │
│  [📄 Generate PDF Report]  [🔄 Try Again]        │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Screenshot 4: User Dashboard / History
```
┌────────────────────────────────────────────────────┐
│              USER DASHBOARD                       │
├────────────────────────────────────────────────────┤
│                                                    │
│  Welcome, Fatima Ahmed! 👋                        │
│                                                    │
│  ─── Quick Stats ────────────────────────────────  │
│  Total Diagnoses: 12      Last Checkup: 2d ago  │
│                                                    │
│  ─── Recent Diagnoses ──────────────────────────  │
│  ┌──────────────────────────────────────────────┐ │
│  │ Date | Condition | Triage | Status          │ │
│  ├──────────────────────────────────────────────┤ │
│  │ 2d   │ Flu-like  │ URGENT │ ✓ Resolved     │ │
│  │ 1w   │ Cough     │ STABLE │ ✓ Improved     │ │
│  │ 2w   │ Headache  │ STABLE │ ✓ Resolved     │ │
│  │ 1mo  │ Dengue    │ URGENT │ ✓ Resolved     │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│  ─── Quick Actions ─────────────────────────────  │
│  [+ New Diagnosis] [📋 View All] [📥 Export]    │
│                                                    │
│  ─── Health Tips ───────────────────────────────  │
│  💡 Stay hydrated during monsoon season          │
│  💡 Get vaccinated against Dengue                │
│  💡 Practice hand hygiene regularly              │
│                                                    │
│  ─── Settings ──────────────────────────────────  │
│  [⚙️ Profile] [🔔 Notifications] [🔐 Security]   │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Screenshot 5: Medicine Price Ticker
```
┌────────────────────────────────────────────────────┐
│          REAL-TIME MEDICINE PRICES (BDT)          │
├────────────────────────────────────────────────────┤
│                                                    │
│  ▶  Paracetamol 500mg: ৳15.00 📈 +20% (Dhaka)   │
│     Aspirin 500mg: ৳20.00 📉 -5% (Chittagong)   │
│     Ibuprofen 200mg: ৳18.50 → 0% (Sylhet)      │
│     Amoxicillin 500mg: ৳45.00 📈 +10% (Dhaka)   │
│     Azithromycin 250mg: ৳35.00 📉 -3% (Khulna) │
│                                                    │
│  [See All Medicines] [Price History] [Alerts]    │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## 5. Development Timeline

### Figure 5.1: Gantt Chart - Project Development

```
Timeline: May 2026 (4-Week Development Sprint)

Week 1: Planning & Design
├─ Mon: Requirements gathering ████
├─ Tue: System architecture ████
├─ Wed: Database design ████
├─ Thu: API specification ████
└─ Fri: Team kickoff ████

Week 2: Core Development (Sprint 1-2)
├─ Mon: Microservice scaffolding ████████
├─ Tue: Backend & Express setup ████████
├─ Wed: Frontend React setup ████████
├─ Thu: Database migrations ████████
└─ Fri: Docker configuration ████████

Week 3: Feature Implementation (Sprint 3)
├─ Mon: Voice recognition ████████████
├─ Tue: CNN inference pipeline ████████████
├─ Wed: RAG system integration ████████████
├─ Thu: API endpoint completion ████████████
└─ Fri: Integration testing ████████████

Week 4: Testing & Deployment (Sprint 4+)
├─ Mon: Unit testing ██████████
├─ Tue: Integration testing ██████████
├─ Wed: Security testing ██████████
├─ Thu: Performance optimization ██████████
└─ Fri: Deployment preparation ██████████

Legend: ████ = Completed, ▒▒▒▒ = In Progress, ░░░░ = Not Started
```

### Figure 5.2: Development Burndown Chart

```
Story Points Remaining

100 │
    │ Initial Backlog
    │ ╱╲
 80 │╱  ╲
    │    ╲  
 60 │     ╲___
    │        ╲
 40 │         ╲___
    │            ╲
 20 │             ╲___
    │                ╲
  0 │_________________╲___
    └──────────────────────────
     Week1  Week2  Week3  Week4
     
Total Points: 120
Completed: 115 (96%)
Remaining: 5 (4%)

✅ Sprint Velocity: ~40 pts/week
✅ Trend: Ahead of schedule
```

---

## 6. Deployment Architecture

### Figure 6.1: Production Multi-Cloud Deployment

```
┌─────────────────────────────────────────────────────┐
│     PRODUCTION DEPLOYMENT - Multi-Cloud Setup      │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │ Cloudflare CDN & DDoS Protection            │  │
│  │ - Global content distribution                │  │
│  │ - SSL/TLS termination                        │  │
│  │ - DNS: mediscan-ai.app                       │  │
│  └───────────────────┬──────────────────────────┘  │
│                      │ HTTPS                        │
│       ┌──────────────┼──────────────┐              │
│       │              │              │              │
│       ▼              ▼              ▼              │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐           │
│  │ Vercel  │  │ Railway │  │ Render  │           │
│  │(Frontend)   │(Backend)   │(AI Svc) │           │
│  │ Next.js │  │ Node.js │  │ Python  │           │
│  │ :3000   │  │ :5000   │  │ :8000   │           │
│  └────┬────┘  └────┬────┘  └────┬────┘           │
│       │              │              │              │
│  Deployments:   Deployments:   Deployments:      │
│  ├─ Git sync   ├─ Git sync    ├─ Docker         │
│  ├─ Auto build ├─ Custom cmd  ├─ Auto rebuild   │
│  ├─ Global CDN ├─ 500MB RAM   ├─ Free tier      │
│  └─ 99.95% uptime  └─ PostgreSQL  └─ May sleep   │
│                    attached           after 15m   │
│       │              │              │              │
│       │        ┌──────────────┐     │              │
│       │        │ PostgreSQL   │     │              │
│       └──────▶ │ + pgvector   │◀────┘              │
│                │ 10GB storage │                    │
│                │ Auto backups │                    │
│                └──────┬───────┘                    │
│                       │                            │
│              ┌────────┴─────────┐                 │
│              │                  │                 │
│              ▼                  ▼                 │
│        ┌──────────────┐   ┌──────────────┐       │
│        │MongoDB Atlas │   │ Google Gemini│       │
│        │Auth Database │   │ API (Cloud)  │       │
│        │512MB storage │   │              │       │
│        │Encrypted     │   │v2.5 Flash    │       │
│        └──────────────┘   └──────────────┘       │
│                                                     │
│  Monitoring & Observability:                      │
│  ├─ Sentry (Error tracking)                       │
│  ├─ DataDog (APM & metrics)                       │
│  ├─ CloudFlare Analytics                          │
│  └─ Custom dashboards                             │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Figure 6.2: Database Architecture - Multi-Tier Storage

```
┌────────────────────────────────────────────────────┐
│           DATABASE ARCHITECTURE                   │
├────────────────────────────────────────────────────┤
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │  PRIMARY DATABASE (PostgreSQL + pgvector)   │ │
│  │                                              │ │
│  │  Tables:                                     │ │
│  │  ┌─────────────────────────────────────┐    │ │
│  │  │ Users (Patient, Doctor, Admin)      │    │ │
│  │  ├─ UUID, email, password_hash         │    │ │
│  │  ├─ Role-based access control (RBAC)  │    │ │
│  │  └─ Audit trail                        │    │ │
│  │                                         │    │ │
│  │  ┌─────────────────────────────────────┐    │ │
│  │  │ Reports (Diagnostic Results)        │    │ │
│  │  ├─ Symptoms, images, AI findings      │    │ │
│  │  ├─ Triage classification              │    │ │
│  │  ├─ Timestamp & user_id FK             │    │ │
│  │  └─ Indexed for fast retrieval         │    │ │
│  │                                         │    │ │
│  │  ┌─────────────────────────────────────┐    │ │
│  │  │ Medical Protocols (RAG Knowledge)   │    │ │
│  │  ├─ Disease name, protocol text        │    │ │
│  │  ├─ Embeddings (pgvector 1536-dim)     │    │ │
│  │  ├─ Keywords for search                │    │ │
│  │  └─ Full-text search index             │    │ │
│  │                                         │    │ │
│  │  ┌─────────────────────────────────────┐    │ │
│  │  │ Healthcare Providers                │    │ │
│  │  ├─ Hospital/clinic/pharmacy data      │    │ │
│  │  ├─ Geospatial index (lat/long)        │    │ │
│  │  ├─ Specialization & ratings           │    │ │
│  │  └─ Contact information                │    │ │
│  │                                         │    │ │
│  │  Backup Strategy:                       │    │ │
│  │  ├─ Daily automated backups            │    │ │
│  │  ├─ 30-day retention                   │    │ │
│  │  ├─ Geo-redundant storage              │    │ │
│  │  └─ 5-minute RTO/RPO SLA               │    │ │
│  └──────────────────────────────────────────────┘ │
│           │                                        │
│           ▼ (Replica)                             │
│  ┌──────────────────────────────────────────────┐ │
│  │  SECONDARY DATABASE (MongoDB Atlas)         │ │
│  │                                              │ │
│  │  Collections:                                │ │
│  │  ┌─────────────────────────────────────┐    │ │
│  │  │ User Sessions (Better-Auth)         │    │ │
│  │  ├─ JWT tokens, refresh tokens         │    │ │
│  │  ├─ Session expiry tracking            │    │ │
│  │  └─ IP logging & device tracking       │    │ │
│  │                                         │    │ │
│  │  ┌─────────────────────────────────────┐    │ │
│  │  │ Diagnostic History                  │    │ │
│  │  ├─ User preferences & bookmarks       │    │ │
│  │  ├─ Past searches & favorites          │    │ │
│  │  └─ Health trends (for analytics)      │    │ │
│  │                                         │    │ │
│  │  Encryption:                            │    │ │
│  │  ├─ At-rest encryption (AES-256)       │    │ │
│  │  ├─ In-transit encryption (TLS)        │    │ │
│  │  └─ Field-level encryption (PII)       │    │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │  CACHE LAYER (Optional - Redis)             │ │
│  │                                              │ │
│  │  Use Cases:                                  │ │
│  │  ├─ Session caching (faster auth)          │ │
│  │  ├─ API response caching                    │ │
│  │  ├─ Rate limiting buckets                   │ │
│  │  └─ Real-time notifications                 │ │
│  │                                              │ │
│  │  TTL: 5-60 minutes depending on data        │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## Key Diagrams Reference

This document contains the following visualizations:

| # | Diagram | Purpose | Location |
|---|---------|---------|----------|
| 1.1 | System Architecture | Overall microservice structure | Section 1 |
| 1.2 | Multi-Modal Input Flow | Data flow from user input to diagnosis | Section 1 |
| 2.1 | Use Case Diagram | Actor interactions with system | Section 2 |
| 2.2 | Class Diagram | Database entity relationships | Section 2 |
| 2.3 | Activity Diagram | Triage workflow process | Section 2 |
| 3.1 | Triage Classification Flow | Decision tree for severity classification | Section 3 |
| 3.2 | CNN Inference Flow | Image processing pipeline | Section 3 |
| 5.1 | Gantt Chart | Project development timeline | Section 5 |
| 5.2 | Burndown Chart | Sprint progress metrics | Section 5 |
| 6.1 | Multi-Cloud Deployment | Production infrastructure layout | Section 6 |
| 6.2 | Database Architecture | Multi-tier storage strategy | Section 6 |

---

**For full diagrams and detailed files, refer to:**
- `Documentation/b1tranger/diagrams/` directory
- Interactive versions: `.drawio` files (open with draw.io)
- Export formats: PDF, PNG available

---

**Document Version:** 1.0  
**Last Updated:** May 10, 2026  
**Status:** FINAL
