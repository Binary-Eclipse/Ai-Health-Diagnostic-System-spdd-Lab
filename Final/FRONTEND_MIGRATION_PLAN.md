# Frontend Migration Plan: Joy's UI → AI Health Diagnostic System

## Overview

The current `Final/ai-health-system/client/` frontend was scaffolded as a minimal placeholder. The production frontend is the polished UI built in `Front-End/Joy/code/`, which uses **Vite + React + Tailwind CSS + DaisyUI** and features a full sidebar dashboard layout.

This document describes what needs to change when migrating Joy's frontend code to replace the current placeholder client.

---

## 1. Architecture Comparison

| Aspect | Current Placeholder (`client/`) | Joy's UI (`Front-End/Joy/code/`) |
|---|---|---|
| Build tool | Create React App (`react-scripts`) | **Vite** (`vite`) |
| Styling | Tailwind CSS v3 | Tailwind CSS + **DaisyUI** |
| Entry file | `src/index.js` | `src/main.jsx` |
| App file | `src/App.js` | `src/App.jsx` |
| Routing | None (single page) | Sidebar-based page switching (state machine) |
| Layout | Single-column form layout | **Sidebar + Dashboard** layout |
| Data fetching | Axios to backend API | `fetch()` from `public/` JSON files (static) |

---

## 2. Pages in Joy's UI and Where AI Features Connect

| Joy's Sidebar Page | Current state | AI Feature to connect |
|---|---|---|
| **Dashboard** (`pagination === "dashboard"`) | Shows cards with static JSON from `public/dashboard.json` | Replace static cards with real patient stats from `GET /api/reports` |
| **Upload Scan** (`pagination === "upload_scan"`) | Not implemented (placeholder nav item only) | Wire to `XrayUpload.jsx` logic + call `POST /api/triage` with X-ray |
| **Symptom Scan** (`pagination === "symptom_scan"`) | Not implemented | Wire to `SymptomInput.jsx` + Bengali voice + call `POST /api/triage` |
| **Medical Reports** (`pagination === "medi_report"`) | Not implemented | Fetch and display patient report history from `GET /api/reports/:patientId` |
| **AI Insights** (`pagination === "ai"`) | Not implemented | Display triage result from `TriageDisplay.jsx` |
| **Profile** (`pagination === "profile"`) | Not implemented | Show patient profile from JWT / auth context |
| **Home page** (before "Get Started") | Has Header, Card_1/2/3, Footer | Keep as landing page — no API changes needed |

---

## 3. Step-by-Step Migration Plan

### Step 1 — Replace the client directory
```
# From the project root
rm -rf Final/ai-health-system/client/src
cp -r Front-End/Joy/code/src Final/ai-health-system/client/src
cp Front-End/Joy/code/index.html Final/ai-health-system/client/public/index.html
```

### Step 2 — Update package.json
The current `client/package.json` uses CRA (`react-scripts`). Replace it with Vite-based dependencies:

```json
{
  "name": "ai-health-system-client",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "axios": "^1.6.2",
    "framer-motion": "^10.16.5",
    "lucide-react": "^0.292.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "daisyui": "^4.4.2"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  },
  "scripts": {
    "start": "vite --host 0.0.0.0 --port 3000",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Step 3 — Add vite.config.js
Create `client/vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
  }
})
```

### Step 4 — Update tailwind.config.js
Add DaisyUI as a plugin:
```js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  plugins: [require("daisyui")],
}
```

### Step 5 — Update Dockerfile for Vite
Replace the current `client/Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```
This works for both CRA and Vite since the `start` script is updated to `vite --host`.

### Step 6 — Move AI feature components into Joy's UI
Copy the AI-specific components from the placeholder client into Joy's `src/components/` directory:

```
cp client/src/components/SymptomInput.jsx  → Front-End/Joy/code/src/components/dashboard_sec/dashboard/SymptomInput.jsx
cp client/src/components/XrayUpload.jsx    → Front-End/Joy/code/src/components/dashboard_sec/dashboard/XrayUpload.jsx
cp client/src/components/TriageDisplay.jsx → Front-End/Joy/code/src/components/dashboard_sec/dashboard/TriageDisplay.jsx
cp client/src/components/PriceTicker.jsx   → Front-End/Joy/code/src/components/Home/PriceTicker.jsx
cp client/src/hooks/useTriage.js           → Front-End/Joy/code/src/hooks/useTriage.js
cp client/src/services/api.js              → Front-End/Joy/code/src/services/api.js
```

### Step 7 — Wire Sidebar navigation to AI components
In `Sidebar.jsx`, replace the comment `{/* Add other pages here when implemented */}` with:

```jsx
{pagination === "upload_scan" && <XrayUpload onFileSelect={setFile} />}
{pagination === "symptom_scan" && <SymptomInput value={symptoms} onChange={setSymptoms} />}
{pagination === "ai" && <TriageDisplay result={result} loading={loading} error={error} />}
```

Add state and hook to `Sidebar.jsx`:
```jsx
import useTriage from '../../hooks/useTriage';
const { submitTriage, result, loading, error } = useTriage();
const [symptoms, setSymptoms] = useState('');
const [file, setFile] = useState(null);
```

### Step 8 — Replace static JSON data with API calls
Joy's dashboard uses `public/dashboard.json`. Replace with:
```js
// In Dashboard.jsx
useEffect(() => {
  fetch('/api/reports/stats')
    .then(res => res.json())
    .then(data => setDashboardData(data));
}, []);
```

Add `GET /api/reports/stats` to the Node.js server that returns report counts and recent triage levels.

### Step 9 — Add authentication
The current system has no login. The Sidebar's `LogOut` button is present but non-functional. Implement:
1. `POST /api/auth/register` and `POST /api/auth/login` routes.
2. JWT token storage in `localStorage`.
3. Protected routes that redirect to a login page if no token is found.
4. Pass JWT as `Authorization: Bearer <token>` header in `api.js`.

---

## 4. Features Affected by Migration

| Feature | Impact | Action required |
|---|---|---|
| X-ray upload | `XrayUpload.jsx` needs integration into `upload_scan` page | Step 6–7 |
| Bengali voice input | `SymptomInput.jsx` needs integration into `symptom_scan` page | Step 6–7 |
| Triage result display | `TriageDisplay.jsx` needs to be shown in `ai` page | Step 6–7 |
| Medicine price ticker | `PriceTicker.jsx` can be placed in the Home page header area | Step 6 |
| Report history | New page needed in Sidebar using `GET /api/reports/:id` | Step 8 |
| Dashboard stats | Replace static `dashboard.json` with live API data | Step 8 |
| Authentication | `LogOut` button exists but no auth system | Step 9 |
| Home landing page | Header, Card_1/2/3, Footer — no changes needed | ✅ Keep as-is |

---

## 5. Files to Delete After Migration

Once Joy's UI replaces the placeholder client, the following files become obsolete:
- `client/src/App.js` (replaced by `App.jsx`)
- `client/src/index.js` (replaced by `main.jsx`)
- `client/src/index.css` (replaced by Joy's CSS)
