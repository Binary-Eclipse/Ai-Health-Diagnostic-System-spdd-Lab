

---

# Remove .env from final commit

---

# AI Health Diagnostic System — Demo Hosting Plan

This guide outlines the optimal step-by-step deployment process to host the project for a live university presentation using entirely free tiers.

## Hosting Architecture
- **Frontend (React)**: Vercel *(Free, never sleeps, lightning fast).*
- **Backend (Node.js)**: Railway *(Free, 500MB is plenty of RAM for a standard Node.js server, rarely sleeps).*
- **Database (PostgreSQL)**: Railway Postgres *(Supports pgvector).*
- **AI Service (Python)**: Hugging Face Spaces *(Free, huge RAM limit, **sleeps after inactivity**).*

---

## Step 1: Deploy the Database & Backend (Railway)

1. Create an account at [Railway.app](https://railway.app).
2. Create a new Project and select **Add a Database** -> **Add PostgreSQL**.
3. Once the database is provisioned, click it, go to the **Connect** tab, and copy your `DATABASE_URL`.
4. Click **New** -> **GitHub Repo** and select your project repository.
5. In the settings for this new service:
   - Set the **Root Directory** to `Final/ai-health-system/server`.
   - Under **Variables**, add:
     - `DATABASE_URL`: *(paste from step 3)*
     - `GEMINI_API_KEY`: *(paste your Google AI Studio key)*
     - `AI_SERVICE_URL`: *(leave blank for now)*
6. Under **Settings** -> **Deploy**:
   - Build Command: `npm install && npx prisma generate`
   - Start Command: `npx prisma migrate deploy && npm start`
7. Under **Settings** -> **Networking**, click **Generate Domain**. Copy this URL (e.g., `https://your-backend.up.railway.app`).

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
4. You can clone the space and push your files from `Final/ai-health-system/ai-service`, or simply drag and drop them using the web interface. Ensure you include `Dockerfile`, `requirements.txt`, `app/`, and `models/`.
5. Hugging Face will automatically begin building the Docker image. Wait until the status says **Running**.
6. Click the three dots menu (top right) -> **Embed this Space** to find the Direct URL (e.g., `https://username-ai-health.hf.space`). Copy this URL.
7. Go back to your Railway Backend project, go to **Variables**, and set `AI_SERVICE_URL` to this Hugging Face URL. Railway will automatically redeploy.

---

## Step 3: Deploy the Frontend (Vercel)

1. Open `Final/ai-health-system/client/src/services/api.js` in your code editor.
2. Update the `baseURL` to point to your Railway domain (e.g., `https://your-backend.up.railway.app/api`). Push this change to GitHub.
3. Create an account at [Vercel.com](https://vercel.com).
4. Click **Add New** -> **Project**.
5. Import your GitHub repository.
6. Under **Root Directory**, click Edit and select `Final/ai-health-system/client`.
7. Framework Preset should be detected automatically (Create React App or Vite).
8. Click **Deploy**.
9. Once finished, visit the generated Vercel URL to test your live, fully-hosted application!

---

## 🚨 The Presentation Day Checklist

Because Hugging Face provides 16GB of RAM for free, they put your AI Service to sleep if it hasn't been used in ~48 hours.

**Do this 10 minutes before you present:**
1. [ ] Log into Hugging Face and navigate to your Space.
2. [ ] If the screen says "Space is Sleeping", click the button to **Restart this Space**.
3. [ ] Wait 2-5 minutes for the status to change to **Running**.
4. [ ] Open your Vercel Frontend link and run a quick test diagnostic (upload an X-ray) to ensure the AI service is fully awake.
5. [ ] You are now ready to present with zero delays!
