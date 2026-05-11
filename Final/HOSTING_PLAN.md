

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
- **AI Service (Python)**: Render *(Free Web Service, supports Docker/Python, **sleeps after inactivity**).* *(Note: You do not need to host the Gemini API itself, as it is hosted by Google. You only need to host this FastAPI microservice to run your CNN models and handle AI routing).*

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

## Step 2: Deploy to Render (Automated)

Instead of manual setup, we use the `render.yaml` Blueprint to ensure all Docker services communicate correctly and environment variables are mapped automatically.

1. Create an account at [Render.com](https://render.com).
2. Click **Blueprints** (in the top navigation) -> **New Blueprint Instance**.
3. Connect your GitHub repository.
4. Render will detect the `render.yaml` file and show you the services to be created (`frontend`, `backend`, `ai-service`).
5. **Configuration during setup:**
   - It will ask you for values like `GEMINI_API_KEY`, `DATABASE_URL`, and `AUTH_DB_URI`.
   - Paste the values you prepared in **Step 1**.
6. Click **Deploy**.
7. Render will automatically handle the "Port Forwarding" and "URL mapping" between your Docker containers, solving the 502 and CORS issues.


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

Because free tiers on Render and Railway put services to sleep after a period of inactivity to save resources, they may take 30-60 seconds to wake up upon the first request.

**Do this 10 minutes before you present:**
1. [ ] Open your Vercel Frontend link and run a quick test diagnostic (upload an X-ray) to ensure the AI service and Node.js backend are fully awake.
2. [ ] (Optional) Log into Render and Railway to manually check that your Web Services are "Live".
3. [ ] You are now ready to present with zero delays!



---

<!-- Archive

## Step 2: Deploy the AI Service (Render)

*(Note: Since you are using the Gemini API, you don't need to host a Large Language Model yourself. This step is only for hosting your Python FastAPI microservice that runs the ResNet-50 CNN model).*

1. Create an account at [Render.com](https://render.com).
2. Click **New** -> **Web Service** and connect your GitHub repository.
3. In the setup:
   - Name: `ai-health-diagnostic-service`
   - Root Directory: `Final/ai-service`
   - Environment: `Docker`
   - Instance Type: Free
4. Click **Create Web Service**.
5. Wait until the status says **Live**.
6. Copy the deployed URL (e.g., `https://ai-health-diagnostic-service.onrender.com`). -->