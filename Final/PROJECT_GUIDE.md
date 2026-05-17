# AI Health Diagnostic System — Complete Project Guide

This document covers:
1. [Project Components Overview](#1-project-components-overview)
2. [Running Locally](#2-running-the-project-locally)
3. [Hosting as a Live Website](#3-hosting-as-a-live-website)

---

## 1. Project Components Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Docker Network                         │
│                                                             │
│  ┌──────────┐    ┌──────────┐    ┌──────────────────────┐  │
│  │ client   │───▶│  server  │───▶│     ai-service       │  │
│  │ Next.js  │    │ Node.js  │    │   FastAPI / Python   │  │
│  │ :3000    │    │ :5000    │    │   :8000              │  │
│  └──────────┘    └────┬─────┘    └──────────────────────┘  │
│         │             │                                     │
│         ▼        ┌────▼─────┐                              │
│       mongo      │    db    │                              │
│       MongoDB    │PostgreSQL│                              │
│       :27017     │+pgvector │                              │
│                  │ :5432    │                              │
│                  └──────────┘                              │
└─────────────────────────────────────────────────────────────┘
```

### Component Requirements

| Component | Technology | Purpose | Port | Docker Image |
|---|---|---|---|---|
| **client** | Next.js 15 + Tailwind CSS v4 | User-facing frontend UI | 3000 | node:18-alpine |
| **server** | Node.js + Express + Prisma | Orchestrator / backend API | 5000 | node:18-alpine |
| **ai-service** | Python + FastAPI | Mock CNN image inference (upgrade: ONNX ResNet-50) | 8000 | python:3.9-slim |
| **db** | PostgreSQL + pgvector | Primary database + vector store (Patient & Report) | 5432 | ankane/pgvector |
| **mongo** | MongoDB 6.0 | Authentication & Diagnostic History store | 27017 | mongo:latest |

### Software Prerequisites

| Software | Minimum Version | Purpose | Download |
|---|---|---|---|
| **Docker Desktop** | 4.x | Runs all 5 containers | https://www.docker.com/products/docker-desktop |
| **Node.js** | 18.x LTS | Running Prisma migrations locally | https://nodejs.org |
| **Git** | Any | Cloning the repository | https://git-scm.com |
| **Chrome or Edge** | Latest | Bengali voice recognition (Web Speech API) | — |

### External Services Required

| Service | Purpose | How to get |
|---|---|---|
| **Gemini API Key** | Powers AI triage reasoning (Gemini 2.5 Flash) | https://aistudio.google.com/app/apikey (free) |
| **PostgreSQL** (via Docker) | Database — handled automatically by Docker | Included in `docker-compose.yml` |
| **MongoDB** (via Docker) | Auth & History — handled automatically by Docker | Included in `docker-compose.yml` |

---

## 2. Running the Project Locally

### Step 1 — Clone the repository

```bash
git clone <your-repo-url>
cd "b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab/Final"
```

### Step 2 — Set up environment variables

Create a file called `.env` in the **`Final/`** root directory:

```env
# Backend Settings
GEMINI_API_KEY="your_gemini_api_key_here"
DATABASE_URL="postgresql://user:password@db:5432/health_db"
AI_SERVICE_URL="http://ai-service:8000"

# Frontend Settings
AUTH_DB_URI="mongodb://mongo:27017/Auth_db"
BETTER_AUTH_SECRET="any_random_32_char_string"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_AI_API_URL="http://localhost:5000/api"
```

> ⚠️ **Never commit `.env` files to Git.** They are already listed in `.gitignore`.

### Step 3 — Start Docker Desktop

Open **Docker Desktop** and wait for the whale icon in the system tray to show "Docker Desktop is running".

### Step 4 — Build and start all services

```bash
# From inside Final/
docker-compose up -d --build
```

> ⏱️ The first build downloads Python dependencies and Node modules. Subsequent builds use cached layers and are much faster.

### Step 5 — Run database migrations

Once the containers are up, initialize the PostgreSQL schema:

```bash
docker-compose exec server npx prisma migrate deploy
```

### Step 6 — (Optional) Seed the database

```bash
node seed.js
```

### Step 7 — Verify all containers are running

```bash
docker-compose ps
```

All **5** containers should show **Up**:
```
ai-health-system-client-1      Up   0.0.0.0:3000->3000/tcp
ai-health-system-server-1      Up   0.0.0.0:5000->5000/tcp
ai-health-system-ai-service-1  Up   0.0.0.0:8000->8000/tcp
ai-health-system-db-1          Up   0.0.0.0:5432->5432/tcp
ai-health-system-mongo-1       Up   0.0.0.0:27017->27017/tcp
```

### Step 8 — Access the application

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| AI Service | http://localhost:8000 |
| AI Service Docs (Swagger) | http://localhost:8000/docs |
| Health Check | http://localhost:5000/health |

### Useful Commands

```bash
# View logs for a specific service
docker-compose logs -f server
docker-compose logs -f client
docker-compose logs -f ai-service

# Stop all containers
docker-compose down

# Stop and delete all data (full reset — wipes PostgreSQL & MongoDB volumes)
docker-compose down -v

# Rebuild only one service after a code change
docker-compose up -d --build client
docker-compose up -d --build server
docker-compose up -d --build ai-service
```

---

## 3. Hosting as a Live Website

There are two recommended approaches: **fully managed (easiest)** and **VPS (most control)**.

---

### Option A — Best Free Plan for Demo (Vercel + Railway + Hugging Face)

Deploy each component to the optimal free tier service:

| Component | Service | Cost | Notes |
|---|---|---|---|
| **Frontend (Next.js)** | Vercel | Free | Lightning fast, never sleeps — already live at `mediscan-weld.vercel.app` |
| **Backend (Node.js)** | Railway | Free tier | 500 MB RAM is plenty for Node.js |
| **AI Service (FastAPI)** | Hugging Face Spaces | Free tier | Current mock CNN is extremely lightweight; real ResNet-50 needs more RAM |
| **Database (PostgreSQL)** | Railway Postgres | Free tier | Includes pgvector, integrated with backend |
| **MongoDB** | MongoDB Atlas | Free tier (M0) | 512 MB free forever |

> **⚠️ Note on Hugging Face "Sleep Mode":**
> After 48 hours of inactivity, Hugging Face puts your Space to sleep. **You must manually click "Restart" on your Space 10 minutes before your project presentation** to avoid a 5-minute cold start delay in front of your professors.

#### Step-by-Step Guide
Please see [`HOSTING_PLAN.md`](HOSTING_PLAN.md) for the exact step-by-step instructions to deploy this specific setup.

---

### Option B — Alternative Managed Services

| Component | Service | Cost | Notes |
|---|---|---|---|
| **Frontend (Next.js)** | Vercel or Netlify | Free | Automatic CI/CD from GitHub |
| **Backend (Node.js)** | Railway or Render | Free tier | Automatic deploys |
| **AI Service (FastAPI)** | Railway or Hugging Face Spaces | Free tier | Current mock is light; real model may need paid tier |
| **Database (PostgreSQL)** | Neon or Railway Postgres | Free tier | Both support pgvector |
| **MongoDB** | MongoDB Atlas M0 | Free | 512 MB, sufficient for auth & history |

> **⚠️ Note on AI Service Hosting — Current vs. Future:**
> The **current mock CNN** (`cnn_inference.py`) uses only `hashlib` and `random` — no ML libraries. It starts in seconds and uses < 50 MB of RAM, making it perfectly viable for any free tier.
>
> If you upgrade to the **real ResNet-50 model** (PyTorch), the service will require:
> - **1.5–2 GB RAM** to load PyTorch + model weights
> - **~2 GB disk** for the PyTorch dependency layer
>
> **Options to keep it lightweight with a real model:**
> 1. **Use ONNX Runtime**: Export `.pth` → `.onnx` (see Appendix below). Drops RAM from ~1.5 GB to ~200 MB.
> 2. **Use a Smaller CNN**: Swap ResNet-50 for `MobileNetV3` or `EfficientNet-B0`.
> 3. **Quantization**: Apply INT8 or FP16 quantization to halve the memory footprint.
> 4. **Offload entirely**: Use Gemini Pro Vision or AWS Rekognition directly from Node.js.

#### Frontend deployment (Vercel)
```bash
cd client
npm run build
# Push to GitHub, connect repo to vercel.com, done.
```

Set environment variables in Vercel dashboard:
```
NEXT_PUBLIC_AI_API_URL=https://your-backend.railway.app/api
BETTER_AUTH_URL=https://your-frontend.vercel.app
BETTER_AUTH_SECRET=your_secret
AUTH_DB_URI=mongodb+srv://...  (from MongoDB Atlas)
```

#### Backend deployment (Railway)
1. Push code to GitHub.
2. Create a new Railway project → "Deploy from GitHub" → select `server/` directory.
3. Add environment variables in Railway dashboard:
   ```
   GEMINI_API_KEY=your_key
   DATABASE_URL=postgresql://...  (from Railway Postgres plugin)
   AI_SERVICE_URL=https://your-ai-service.railway.app
   CORS_ORIGIN=https://your-frontend.vercel.app
   ```

#### Database (Neon + pgvector)
1. Create a free account at https://neon.tech
2. Enable the `pgvector` extension in the SQL console: `CREATE EXTENSION vector;`
3. Copy the connection string and set it as `DATABASE_URL`.
4. Run migrations: `npx prisma migrate deploy`

---

### Option C — VPS Deployment (DigitalOcean / Linode / AWS EC2)

Deploy the entire `docker-compose.yml` stack on a single Linux server.

#### Minimum server specs
| Resource | Minimum | Recommended |
|---|---|---|
| CPU | 2 vCPU | 4 vCPU |
| RAM | 4 GB | 8 GB (real AI model needs ~2 GB) |
| Storage | 20 GB | 40 GB (Docker images are large) |
| OS | Ubuntu 22.04 LTS | Ubuntu 22.04 LTS |

#### Deployment steps

```bash
# 1. SSH into your server
ssh root@your-server-ip

# 2. Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# 3. Install Docker Compose
sudo apt install docker-compose-plugin

# 4. Clone the repository
git clone <your-repo-url>
cd "b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab/Final"

# 5. Create .env file
cp .env.md .env
# Edit .env and fill in your GEMINI_API_KEY and other secrets

# 6. Build and start all 5 services
docker-compose up -d --build

# 7. Run migrations
docker-compose exec server npx prisma migrate deploy
```

#### Set up a domain name (optional but recommended)
1. Point your domain's A record to the server's IP address.
2. Install Nginx as a reverse proxy:

```nginx
# /etc/nginx/sites-available/ai-health
server {
    listen 80;
    server_name yourdomain.com;

    # Frontend
    location / {
        proxy_pass http://localhost:3000;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:5000;
    }

    # AI Service
    location /ai/ {
        proxy_pass http://localhost:8000;
    }
}
```

3. Install SSL certificate (free):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

#### Update client API URL for production
**File**: `Final/client/.env.local` (Local) or Vercel Dashboard
```env
# Development
NEXT_PUBLIC_AI_API_URL=http://localhost:5000/api

# Production
NEXT_PUBLIC_AI_API_URL=https://your-backend-domain.com/api
```

The application consumes this in `src/lib/useTriage.js`:
```js
const API_URL = process.env.NEXT_PUBLIC_AI_API_URL || 'http://localhost:5000/api';
```

---

## 4. Security Checklist Before Going Live

- [ ] Replace `POSTGRES_PASSWORD: password` in `docker-compose.yml` with a strong password
- [ ] Set `NODE_ENV=production` in server environment
- [ ] Add HTTPS (SSL certificate via Let's Encrypt / Certbot)
- [ ] Restrict CORS in `server/src/index.js` to your frontend domain only (use `CORS_ORIGIN` env var)
- [ ] Ensure `.env` files are in `.gitignore` and never committed
- [ ] Review Gemini API rate limits and set up billing alerts in Google Cloud Console
- [ ] Configure MongoDB Atlas IP allowlist to your server IP only
- [ ] Configure Hugging Face Space visibility appropriately (Public Spaces allow anyone to hit your AI endpoint — consider private Spaces or token-gated requests for production)

---

## 5. Appendix: PyTorch to ONNX Conversion Guide

> Refer to [`5.1 pytorch and onnx.md`](../AI/b1tranger/prompts/5.1%20pytorch%20and%20onnx.md) for further notes.

If you decide to upgrade from the mock CNN to a real trained model and need to host on a memory-constrained server, convert your PyTorch model to ONNX format to eliminate the heavy PyTorch dependency.

### Step 1: Export the Model (Run locally)

Create a short Python script (`export_onnx.py`) to convert your trained `.pth` model to an `.onnx` file:

```python
import torch
import torchvision.models as models

# 1. Load your trained PyTorch model architecture
model = models.resnet50()

# 2. Load the trained weights (if you have them)
# model.load_state_dict(torch.load("my_trained_xray_model.pth"))
model.eval()  # Set to evaluation mode

# 3. Create a dummy blank image (1 image, 3 color channels, 224x224 pixels)
dummy_input = torch.randn(1, 3, 224, 224)

# 4. Export it to ONNX format
torch.onnx.export(
    model,
    dummy_input,
    "optimized_xray_model.onnx",
    input_names=["input"],
    output_names=["output"]
)
print("Conversion complete: optimized_xray_model.onnx generated!")
```

### Step 2: Update the AI Service Dependencies

In `Final/ai-service/requirements.txt`:
1. **Add**: `onnxruntime` and `Pillow`.
2. *(If using a real PyTorch model previously)* **Remove**: `torch` and `torchvision`.

### Step 3: Update `cnn_inference.py`

Replace the mock logic in `Final/ai-service/app/processors/cnn_inference.py` with ONNX Runtime inference:

```python
import onnxruntime as ort
import numpy as np
from PIL import Image
import io

# Load the ONNX model session
ort_session = ort.InferenceSession("app/models/optimized_xray_model.onnx")

def preprocess_image(image_bytes: bytes) -> np.ndarray:
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image = image.resize((224, 224))
    img_array = np.array(image, dtype=np.float32) / 255.0

    # Normalize with ImageNet mean and std
    mean = np.array([0.485, 0.456, 0.406])
    std  = np.array([0.229, 0.224, 0.225])
    img_array = (img_array - mean) / std

    # Transpose to (channels, height, width) and add batch dimension
    img_array = np.transpose(img_array, (2, 0, 1))
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

def detect_anomalies(image_bytes: bytes) -> dict:
    input_array = preprocess_image(image_bytes)
    ort_inputs  = {ort_session.get_inputs()[0].name: input_array}
    ort_outs    = ort_session.run(None, ort_inputs)

    predictions  = ort_outs[0][0]
    predicted_idx = int(np.argmax(predictions))
    confidence    = float(np.max(predictions))

    # Map index to clinical finding
    LABELS = ["Normal", "Consolidation", "Pleural Effusion", "Cardiomegaly", "Nodule"]
    prediction = LABELS[predicted_idx % len(LABELS)]
    anomalies  = [] if prediction == "Normal" else [prediction]

    return {
        "prediction":  prediction,
        "confidence":  round(confidence, 3),
        "anomalies":   anomalies,
        "model":       "ResNet-50-ONNX",
        "disclaimer":  "For demonstration only. Clinical radiology review required."
    }
```

This switch drops the AI Service RAM usage from ~1.5 GB down to ~200 MB, making it viable for almost any free hosting tier.
