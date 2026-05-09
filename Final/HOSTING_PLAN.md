

---

# Remove .env from final commit

---

# AI Health Diagnostic System — Demo Hosting Plan

This guide outlines the optimal step-by-step deployment process to host the project for a live university presentation using entirely free tiers.

## Hosting Architecture
- **Frontend (Next.js)**: Vercel *(Free, never sleeps, lightning fast).*
- **Backend (Node.js)**: Railway *(Free, 500MB is plenty of RAM for a standard Node.js server, rarely sleeps).*
- **Database (PostgreSQL)**: Railway Postgres *(Supports pgvector).*
- **Database (MongoDB)**: MongoDB Atlas *(For Frontend Auth & History).*
- **AI Service (Python)**: Hugging Face Spaces *(Free, huge RAM limit, **sleeps after inactivity**).*

---

## Step 1: Deploy the Databases

### A. PostgreSQL (Railway)
1. Create an account at [Railway.app](https://railway.app).
2. Create a new Project and select **Add a Database** -> **Add PostgreSQL**.
3. Once provisioned, copy the `DATABASE_URL` from the **Connect** tab.

### B. MongoDB (Atlas)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster (Free Shared Tier).
3. Under **Database Access**, create a user and password.
4. Under **Network Access**, allow access from anywhere (`0.0.0.0/0`).
5. Click **Connect** -> **Drivers** and copy your Connection String.

---

## Step 2: Deploy the AI Service (Hugging Face Spaces)

1. Create an account at [Hugging Face](https://huggingface.co).
2. Click your profile and select **New Space**.
3. Settings:
   - Space Name: `ai-health-diagnostic`
   - License: `MIT`
   - Space SDK: **Docker** -> **Blank**
   - Space Hardware: Free (2 vCPU, 16GB RAM)
   - Privacy: Public (recommended for demo purposes)
4. Upload the contents of the `Final/ai-service` directory (Dockerfile, requirements.txt, app/, models/).
5. Wait until the status says **Running**.
6. Click the three dots menu (top right) -> **Embed this Space** to find the **Direct URL** (e.g., `https://username-ai-health.hf.space`). Copy this URL.

---

## Step 3: Deploy the Backend (Railway)

1. In your Railway project, click **New** -> **GitHub Repo** and select your project repository.
2. In the settings for this new service:
   - Set the **Root Directory** to `Final/server`.
   - Under **Variables**, add:
     - `DATABASE_URL`: *(paste from Step 1A)*
     - `GEMINI_API_KEY`: *(your Google AI Studio key)*
     - `AI_SERVICE_URL`: *(paste Direct URL from Step 2)*
3. Under **Settings** -> **Deploy**:
   - Build Command: `npm install && npx prisma generate`
   - Start Command: `npx prisma migrate deploy && npm start`
4. Under **Settings** -> **Networking**, click **Generate Domain**. Copy this URL (e.g., `https://your-backend.up.railway.app`).

---

## Step 4: Deploy the Frontend (Vercel)

1. Create an account at [Vercel.com](https://vercel.com).
2. Click **Add New** -> **Project** and import your GitHub repository.
3. In the configuration:
   - **Root Directory**: `Final/client`
   - **Framework Preset**: Next.js
   - **Environment Variables**:
     - `AUTH_DB_URI`: *(paste your MongoDB Connection String from Step 1B)*
     - `BETTER_AUTH_SECRET`: *(a random 32-character hex string)*
     - `BETTER_AUTH_URL`: *(your Vercel URL, e.g., `https://your-app.vercel.app`)*
     - `NEXT_PUBLIC_AI_API_URL`: *(your Railway Backend URL from Step 3 + `/api`)*
4. Click **Deploy**.
5. Once finished, visit your live site!

---

## 🚨 The Presentation Day Checklist

Because Hugging Face provides 16GB of RAM for free, they put your AI Service to sleep if it hasn't been used in ~48 hours.

**Do this 10 minutes before you present:**
1. [ ] Log into Hugging Face and navigate to your Space.
2. [ ] If the screen says "Space is Sleeping", click the button to **Restart this Space**.
3. [ ] Wait 2-5 minutes for the status to change to **Running**.
4. [ ] Open your Vercel Frontend link and run a quick test diagnostic (upload an X-ray) to ensure the AI service is fully awake.
5. [ ] You are now ready to present with zero delays!
