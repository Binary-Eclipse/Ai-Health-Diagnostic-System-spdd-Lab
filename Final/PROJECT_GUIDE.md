# AI Health Diagnostic System — Complete Project Guide

This document covers:
1. [Project Components Overview](#1-project-components-overview)
2. [Running Locally](#2-running-the-project-locally)
3. [Hosting as a Live Website](#3-hosting-as-a-live-website)

---

## 1. Project Components Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Network                       │
│                                                         │
│  ┌──────────┐    ┌──────────┐    ┌──────────────────┐  │
│  │ client   │───▶│  server  │───▶│   ai-service     │  │
│  │ React    │    │ Node.js  │    │   FastAPI/Python  │  │
│  │ :3000    │    │ :5000    │    │   :8000           │  │
│  └──────────┘    └────┬─────┘    └──────────────────┘  │
│                       │                                 │
│                  ┌────▼─────┐                          │
│                  │    db    │                          │
│                  │PostgreSQL│                          │
│                  │+ pgvector│                          │
│                  │ :5432    │                          │
│                  └──────────┘                          │
└─────────────────────────────────────────────────────────┘
```

### Component Requirements

| Component | Technology | Purpose | Port | Docker Image |
|---|---|---|---|---|
| **client** | Next.js 15 + Tailwind CSS v4 | User-facing frontend UI | 3000 | node:18-alpine |
| **server** | Node.js + Express + Prisma | Orchestrator / backend API | 5000 | node:18-alpine |
| **ai-service** | Python + FastAPI + ONNX | CNN X-ray inference | 8000 | python:3.9-slim |
| **db** | PostgreSQL + pgvector | Primary database + vector store | 5432 | ankane/pgvector |
| **mongo** | MongoDB 6.0 | Authentication & History store | 27017 | mongo:latest |

### Software Prerequisites

| Software | Minimum Version | Purpose | Download |
|---|---|---|---|
| **Docker Desktop** | 4.x | Runs all 4 containers | https://www.docker.com/products/docker-desktop |
| **Node.js** | 18.x LTS | Running Prisma migrations locally | https://nodejs.org |
| **Git** | Any | Cloning the repository | https://git-scm.com |
| **Chrome or Edge** | Latest | Bengali voice recognition (Web Speech API) | — |

### External Services Required

| Service | Purpose | How to get |
|---|---|---|
| **Gemini API Key** | Powers AI triage reasoning | https://aistudio.google.com/app/apikey (free) |
| **PostgreSQL** (via Docker) | Database — handled automatically by Docker | Included in `docker-compose.yml` |

---

## 2. Running the Project Locally

### Step 1 — Clone the repository

```bash
git clone <your-repo-url>
cd "b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab/Final/ai-health-system"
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

### Step 5 — Run database migrations

Once the containers are up, you need to initialize the PostgreSQL schema:

```bash
docker-compose exec server npx prisma migrate deploy
```

> ⏱️ The first build will take 5–15 minutes because it downloads Python ML libraries (~2.5 GB for the AI service). Subsequent builds are fast (cached layers).

### Step 7 — Verify all containers are running

```bash
docker-compose ps
```

All 4 containers should show **Up**:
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
| AI Service Docs | http://localhost:8000/docs |

### Useful Commands

```bash
# View logs for a specific service
docker-compose logs -f server
docker-compose logs -f client
docker-compose logs -f ai-service

# Stop all containers
docker-compose down

# Stop and delete all data (full reset)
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
| **Frontend (React)** | Vercel | Free | Lightning fast, never sleeps |
| **Backend (Node.js)** | Railway | Free tier | 500MB RAM is plenty for Node.js |
| **AI Service (FastAPI)** | Hugging Face Spaces | Free tier | 16GB RAM for PyTorch, **will sleep** if inactive |
| **Database (PostgreSQL)** | Railway Postgres | Free tier | Includes pgvector, integrated with backend |

> **⚠️ Note on Hugging Face "Sleep Mode":**
> After 48 hours of inactivity, Hugging Face puts your Space to sleep. **You must manually click "Restart" on your Space 10 minutes before your project presentation** to avoid a 5-minute cold start delay in front of your professors.

#### Step-by-Step Guide
Please see [`HOSTING_PLAN.md`](HOSTING_PLAN.md) for the exact step-by-step instructions to deploy this specific setup.

---

### Option B — Alternative Managed Services

Deploy each component to a free/cheap managed service:

| Component | Service | Cost | Notes |
|---|---|---|---|
| **Frontend (React)** | Vercel or Netlify | Free | Automatic CI/CD from GitHub |
| **Backend (Node.js)** | Railway or Render | Free tier | Automatic deploys |
| **AI Service (FastAPI)** | Railway or Hugging Face Spaces | Free tier | Heavy — may need paid tier |
| **Database (PostgreSQL)** | Neon or Railway Postgres | Free tier | Supports pgvector |

> **⚠️ Note on AI Service Hosting Requirements:**
> The `ai-service` is "Heavy" because it loads a full PyTorch ResNet-50 model into memory. 
> - **Resource Requirements**: It needs at least **1.5 GB to 2 GB of RAM** just to start up, plus ~2 GB of disk space for the PyTorch dependencies.
> - **The Problem**: Free tiers on Railway (500MB RAM) or Hugging Face Spaces (16GB RAM for free but slow CPU spin-ups) might struggle or crash with "Out of Memory" (OOM) errors.
> 
> **How to reduce the load for free hosting:**
> 1. **Use ONNX Runtime**: Convert the `.pth` model to an `.onnx` model. ONNX Runtime is extremely lightweight and fast for CPU inference, removing the need to install the massive 2GB `torch` library.
> 2. **Use a Smaller CNN**: Swap ResNet-50 for `MobileNetV3` or `EfficientNet-B0`. They require much less RAM (often < 300MB) while maintaining decent accuracy.
> 3. **Quantization**: Apply INT8 or FP16 quantization to the model weights to halve the memory footprint.
> 4. **Offload entirely**: Skip hosting the Python AI service and use a third-party Vision API (like Gemini Pro Vision, if supported, or AWS Rekognition) directly from your Node.js backend.

#### Frontend deployment (Vercel)
```bash
cd client
npm run build
# Push to GitHub, connect repo to vercel.com, done.
```

Set environment variable in Vercel dashboard:
```
REACT_APP_API_URL=https://your-backend.railway.app
```

#### Backend deployment (Railway)
1. Push code to GitHub.
2. Create a new Railway project → "Deploy from GitHub" → select `server/` directory.
3. Add environment variables in Railway dashboard:
   ```
   GEMINI_API_KEY=your_key
   DATABASE_URL=postgresql://...  (from Railway Postgres plugin)
   AI_SERVICE_URL=https://your-ai-service.railway.app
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
| RAM | 4 GB | 8 GB (AI service needs ~2 GB) |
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
cd "b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab/Final/ai-health-system"

# 5. Create .env file
echo 'GEMINI_API_KEY="your_key"' > .env

# 6. Build and start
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
The frontend manages the backend URL via environment variables. In production, you should set this in your hosting provider's dashboard (e.g., Vercel).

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
- [ ] Restrict CORS in `server/src/index.js` to your frontend domain only
- [ ] Enable JWT authentication for all `/api/triage` and `/api/reports` routes
- [ ] Ensure `.env` files are in `.gitignore` and never committed
- [ ] Review Gemini API rate limits and set up billing alerts in Google Cloud Console
- [ ] Configure Hugging Face Space visibility appropriately (Public Spaces mean anyone can hit your AI endpoint, consider using tokens for production).

---

## 5. Appendix: PyTorch to ONNX Conversion Guide

refer to [5.1 pytorch and onnx.md](../AI/b1tranger/prompts/5.1%20pytorch%20and%20onnx.md) for further notes on this

If you decide to host the AI service on a heavily constrained server (like Railway's 500MB tier), you must convert your PyTorch model to ONNX format to eliminate the heavy PyTorch dependency.

### Step 1: Export the Model (Run locally on your machine)

Create a short Python script (`export_onnx.py`) to convert your trained `.pth` model to an `.onnx` file:

```python
import torch
import torchvision.models as models

# 1. Load your trained PyTorch model architecture
model = models.resnet50()

# 2. Load the trained weights (if you have them)
# model.load_state_dict(torch.load("my_trained_xray_model.pth"))
model.eval() # Set it to testing/evaluation mode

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

In `Final/ai-health-system/ai-service/requirements.txt`:
1. **Delete**: `torch` and `torchvision`.
2. **Add**: `onnxruntime` and `numpy`.

### Step 3: Update `cnn_inference.py`

Modify `Final/ai-health-system/ai-service/app/processors/cnn_inference.py` to use `onnxruntime` instead of `torch`:

```python
import onnxruntime as ort
import numpy as np
from PIL import Image

# Load the ONNX model session
ort_session = ort.InferenceSession("optimized_xray_model.onnx")

def preprocess_image(image: Image.Image) -> np.ndarray:
    # Manual preprocessing without torchvision
    image = image.resize((224, 224))
    img_array = np.array(image, dtype=np.float32) / 255.0
    
    # Normalize with ImageNet mean and std
    mean = np.array([0.485, 0.456, 0.406])
    std = np.array([0.229, 0.224, 0.225])
    img_array = (img_array - mean) / std
    
    # Transpose to (channels, height, width) and add batch dimension
    img_array = np.transpose(img_array, (2, 0, 1))
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

def run_inference(image: Image.Image):
    input_array = preprocess_image(image)
    
    # Run the model!
    ort_inputs = {ort_session.get_inputs()[0].name: input_array}
    ort_outs = ort_session.run(None, ort_inputs)
    
    # The rest of the post-processing (softmax, argmax) is done via numpy
    predictions = ort_outs[0][0]
    predicted_idx = np.argmax(predictions)
    
    return predicted_idx
```

This simple switch drops your AI Service's RAM usage from ~1.5GB down to ~200MB, making it perfectly viable for almost any free hosting tier!
