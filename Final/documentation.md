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

**Backend & Microservices:**
- Node.js & Express (Main Orchestrator)
- Prisma ORM
- Python & FastAPI (AI Microservice for CNN Inference)

**Databases:**
- PostgreSQL + `pgvector` (Primary Database & RAG embeddings)
- MongoDB Atlas (Authentication and History Storage)

**AI & Machine Learning:**
- Gemini 1.5 Flash (Diagnostic Reasoning)
- ResNet-50 (Vision / Image Diagnostics)
- RAG (Retrieval-Augmented Generation) grounded in Bangladesh Medical Protocols

### 3. Implemented Features
- **Multi-Modal Input:** Submit symptoms via natural language text, Bengali voice commands, or uploaded Chest X-rays (JPEG/PNG).
- **AI Triage System:** Automatically classifies cases into Stable, Urgent, or Emergency levels based on clinical severity.
- **RAG-Grounded Reasoning:** Uses medical guidelines (Dengue, Typhoid, Pneumonia, etc.) to ensure responses align with official Bangladesh Medical Protocols.
- **CNN Image Diagnostics:** Analyzes medical scans to detect anomalies with high precision.
- **Secure Authentication & History:** Robust user sessions and history management allowing persistent tracking of health scans for long-term health monitoring.
- **Doctor Suggestion System:** Suggests relevant specialists and nearby healthcare options based on the triage results.

### 4. Advantage
- **Cost-Effective:** Offers a free basic diagnosis which saves time and money.
- **User-Friendly:** Simple, intuitive interface with Bengali language support, ensuring no prior medical knowledge is required to use the platform.
- **Localized Focus:** Tailored for the medical landscape of Bangladesh, specifically focusing on prevalent local diseases like Dengue, Malaria, and Typhoid.
- **Instant Triage:** Reduces waiting times by providing immediate triage results and determining whether an emergency visit is necessary.

### 5. Business Model
The project adopts a scalable, freemium business model tailored for both individual users and healthcare businesses:
- **Free Tier:** 
  - Basic symptom checker and preliminary prediction.
  - Limited doctor and specialist suggestions.
- **Paid Features (B2C & B2B):**
  - **Per Scan Analysis:** Users pay a small fee per advanced medical report or image scan analyzed by the AI.
  - **Premium Subscription:** Monthly subscription offering advanced health insights, detailed analytical reports, and comprehensive history tracking.
  - **Pharmacy Subscription Model:** B2B integration providing the system to local pharmacies for a monthly fee. Pharmacies can then offer diagnostic services to walk-in customers and earn revenue.

### 6. Future Implementation
- **Advanced NLP & Chat:** Fully conversational, chat-based symptom input.
- **Enhanced Voice Support:** Deeper integration for native Bengali voice input across the entire platform.
- **Expanded Medical Imaging:** Scaling CNN models to support MRI, CT scans, and other types of X-rays.
- **Emergency Alert System:** Automated SOS and alert dispatch to nearest hospitals for critical cases.
- **Offline / Low-Internet Mode:** A lightweight mobile version capable of basic triage without continuous internet access.
- **Wearable Device Integration:** Connecting with smartwatches to pull real-time health metrics (heart rate, SpO2) into the diagnostic pipeline.

### 7. What We Face & Learn In Short
- **Complex System Integration:** Learned to seamlessly connect a Next.js frontend with a dual-backend architecture (Node.js for orchestration, Python for AI).
- **RAG Implementation:** Faced challenges in accurately retrieving context from medical protocols, learning how to effectively chunk and vectorize clinical text.
- **Handling Multi-Modal Data:** Overcame difficulties in processing both text-based symptoms and image uploads (CNN) concurrently and normalizing the outputs.
- **Deployment & Orchestration:** Gained hands-on experience in containerizing the system with Docker and managing multiple databases (PostgreSQL & MongoDB).

### 8. Conclusion
MediScan AI serves as a vital stepping stone toward democratizing healthcare in Bangladesh. By combining an intuitive interface with powerful AI models and localized medical protocols, the system successfully bridges the gap between patients and preliminary medical triage. As the platform scales through its proposed business model and future feature implementations, it holds the potential to significantly alleviate the burden on the traditional healthcare infrastructure while providing life-saving early detection.
