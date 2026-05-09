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
- `/client`: Next.js Frontend.
- `/server`: Node.js Backend Orchestrator.
- `/ai-service`: Python FastAPI CNN service.
- `/data`: Medical protocols and RAG knowledge base.
- `/Documentation`: Technical guides and development logs.

## 📄 License
This project is licensed under the **MIT License**.

---
*Developed for the SPDD Lab — University Presentation Showcase.*
