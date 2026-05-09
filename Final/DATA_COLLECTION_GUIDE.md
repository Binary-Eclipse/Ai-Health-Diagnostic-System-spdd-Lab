# AI Health Diagnostic System — Data Collection Guide

This document explains **what real-world data needs to be collected** to replace the current mock data and make the system production-ready, which files consume that data, and how to organise it.

---

## 1. Medical Protocols (RAG Knowledge Base)

### What to collect
Curated, peer-reviewed clinical guidelines adapted for Bangladesh, covering at minimum:

| Disease | Priority | Source to reference |
|---|---|---|
| Dengue Fever | ✅ Done (mock) | DGHS Bangladesh Dengue Management Guidelines |
| Typhoid Fever | ✅ Done (mock) | WHO Typhoid Treatment Guidelines + IEDCR protocols |
| Acute Respiratory Infection / Pneumonia | ✅ Done (mock) | WHO ARI Classification + NTCP guidelines |
| Acute Diarrhoea / Cholera | ✅ Done (mock) | WHO ORS Plan A/B/C + DGHS cholera protocols |
| Malaria | ❌ Needed | DGHS Malaria Elimination Programme |
| Tuberculosis (TB) | ❌ Needed | NTCP Bangladesh Treatment Guidelines |
| Diabetes Emergencies | ❌ Needed | BIRDEM / WHO Diabetes Guidelines |
| Snake Bite / Poisoning | ❌ Needed | WHO Clinical Toxicology, Bangladesh specific anti-venoms |
| Heat Stroke | ❌ Needed | WHO Climate Health Guidelines |
| Obstetric Emergencies | ❌ Needed | DGHS MH guidelines (eclampsia, PPH, obstructed labour) |

### How to organise
```
data/medical_protocols/
├── dengue_protocol.md         ✅ exists
├── typhoid_protocol.md        ✅ exists
├── ari_pneumonia_protocol.md  ✅ exists
├── diarrhoea_cholera_protocol.md ✅ exists
├── malaria_protocol.md        ❌ collect and add
├── tuberculosis_protocol.md   ❌ collect and add
├── diabetes_protocol.md       ❌ collect and add
├── snakebite_protocol.md      ❌ collect and add
└── obstetric_emergencies.md   ❌ collect and add
```

### Which files use this data
| File | How it uses the data |
|---|---|
| `server/src/services/rag.service.js` | Currently hardcoded mock — in production, this will query a pgvector table populated from these markdown files |
| `data/vector_scripts/embed_knowledge.py` | Reads these markdown files, chunks them, and stores embeddings in PostgreSQL |
| `server/src/services/gemini.service.js` | Receives the retrieved context and injects it into the Gemini prompt |

### How to activate real RAG
1. Run `python data/vector_scripts/embed_knowledge.py` to embed all `.md` files into the `pgvector` database.
2. Update `rag.service.js` to perform a similarity search query instead of returning the hardcoded constant (see upgrade comment inside the file).

---

## 2. Medicine Price Data

### What to collect
Real-time or weekly-updated medicine pricing from Bangladeshi pharmacies. Recommended sources:
- **DGDA (Directorate General of Drug Administration)** — official price list: https://www.dgda.gov.bd
- **Manual field collection**: Survey 5–10 pharmacies in Dhaka, Chittagong, Sylhet, Rajshahi, Khulna
- **Scraping (with permission)**: pharmabd.com, medicinespk.com (Bangladesh listings)

### Format
The CSV file at `data/local_pharmacy_data.csv` must follow this schema:

```csv
name,base_price,current_price,region,change_pct,unit
Paracetamol (500mg),12.50,15.00,Dhaka,+20%,tablet
```

### Columns
| Column | Description |
|---|---|
| `name` | Brand name + dosage (e.g., "Paracetamol 500mg") |
| `base_price` | Reference/regulated price (BDT) |
| `current_price` | Current market price (BDT) |
| `region` | Dhaka / Chittagong / Sylhet / Rajshahi / Khulna / Barishal |
| `change_pct` | Price change as percentage string (e.g., "+10%", "-5%", "0%") |
| `unit` | tablet / capsule / vial / inhaler / syrup / packet |

### Which files use this data
| File | How it uses the data |
|---|---|
| `client/src/components/PriceTicker.jsx` | Currently hardcoded from CSV values. In production, add `GET /api/pharmacy-prices` endpoint that reads and serves the CSV |
| `data/local_pharmacy_data.csv` | Primary source file |

### To activate live pricing
1. Create `server/src/api/routes/pharmacy.routes.js` that reads the CSV and serves it via `GET /api/pharmacy-prices`.
2. Update `PriceTicker.jsx` to fetch from that endpoint instead of using the static array.

---

## 3. Chest X-Ray Training Data (CNN Model)

### What to collect
A labelled chest X-ray dataset specific to Bangladesh/South Asia pathology. This is needed to fine-tune or train the ResNet-50 CNN model.

| Dataset | Description | Access |
|---|---|---|
| **NIH ChestX-ray14** | 112,000 X-rays, 14 disease labels | Free download from NIH |
| **CheXpert** | 224,316 X-rays, 14 conditions | Stanford University (registration required) |
| **Montgomery/Shenzhen TB** | TB-focused chest X-ray sets | Free, WHO partner datasets |
| **Local Bangladeshi data** | Collect from partnered hospitals (DMCH, BSMMU, etc.) | Requires ethics board approval + data sharing MOU |

### Where to store
```
ai-service/app/models/
└── xray_model.pth     ← fine-tuned model weights go here (not committed to git — too large)
```

### Which files use this data
| File | How it uses the data |
|---|---|
| `ai-service/app/processors/cnn_inference.py` | Loads the model and runs inference on uploaded X-ray images |
| `ai-service/app/main.py` | Calls `detect_anomalies()` via the `/diagnose-xray` endpoint |
| `server/src/services/aiBridge.service.js` | Forwards X-ray file from the Node.js backend to the FastAPI AI service |

### Important notes
- Model weights (`.pth` files) can be 100–500MB — add to `.gitignore` and use a separate artifact store (e.g., AWS S3, Google Cloud Storage).
- Any model trained on patient data requires **IRB/ethics board approval**.
- Until real weights are available, the current ResNet-50 ImageNet proxy in `cnn_inference.py` provides a functional (but non-medical) result.

---

## 4. Patient Data (Database)

### What the schema already captures
The Prisma schema (`server/prisma/schema.prisma`) already has:
- `Patient` — id, email, name, createdAt
- `Report` — id, patientId, symptoms, triageLevel, assessment, cnnAnalysis, createdAt

### What else to consider collecting (extend the schema)
| Field | Purpose |
|---|---|
| `Patient.age` | Age-adjusted triage logic (children vs elderly) |
| `Patient.gender` | Relevant for obstetric and certain disease protocols |
| `Patient.district` | Map disease prevalence to geographic region |
| `Report.voiceTranscript` | Store the original Bengali voice input |
| `Report.doctorId` | Link to a doctor for follow-up matching |
| `Report.xrayImagePath` | Encrypted path to stored X-ray file |

Add these by editing `server/prisma/schema.prisma` and running `npx prisma migrate dev`.
