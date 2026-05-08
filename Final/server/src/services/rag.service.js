/**
 * RAG (Retrieval-Augmented Generation) Service
 * 
 * CURRENT STATE: Uses rich mock context based on real Bangladesh medical protocols.
 * 
 * PRODUCTION UPGRADE: Replace retrieveMedicalContext() with a real pgvector 
 * similarity search. Steps:
 *   1. Run data/vector_scripts/embed_knowledge.py to chunk and embed the markdown
 *      files in data/medical_protocols/ into the PostgreSQL pgvector table.
 *   2. Replace the mock below with:
 *        const { PrismaClient } = require('@prisma/client');
 *        const prisma = new PrismaClient();
 *        const results = await prisma.$queryRaw`
 *          SELECT content FROM medical_embeddings
 *          ORDER BY embedding <-> ${queryEmbedding}::vector
 *          LIMIT 3
 *        `;
 *        return results.map(r => r.content).join('\n\n');
 */

const BANGLADESH_MEDICAL_PROTOCOLS = `
=== DENGUE FEVER (Bangladesh) ===
Symptoms: High fever (104°F/40°C), severe headache, pain behind eyes, muscle/joint pain, skin rash, nausea.
Triage:
  - STABLE: Normal appetite, no bleeding, fever manageable with Paracetamol. Monitor platelet count (>100,000).
  - URGENT: Persistent vomiting, abdominal pain, platelet 50,000–100,000, hematocrit rising >20%.
  - EMERGENCY: Platelet <50,000, spontaneous bleeding (gum/nose/skin), hypotension, cold extremities (Dengue Shock Syndrome). Call 999.
Treatment: Paracetamol only (NO Aspirin/Ibuprofen — risk of bleeding). Increase fluid intake. Hospitalize if Urgent/Emergency.
Peak Season: June–November (monsoon). Common in Dhaka, Chittagong, Sylhet.

=== TYPHOID FEVER (Bangladesh) ===
Symptoms: Sustained fever 39–40°C for 3+ days, headache, fatigue, abdominal pain, coated tongue, constipation (early) or diarrhoea (late).
Triage:
  - STABLE: Fever <39°C, alert, tolerating oral fluids. Treat outpatient with oral Azithromycin 500mg OD × 5–7 days.
  - URGENT: Fever >5 days despite antibiotics, severe abdominal pain, unable to take oral medication.
  - EMERGENCY: Intestinal perforation (acute rigid abdomen), encephalopathy, myocarditis, haemorrhage. Immediate hospital admission.
Treatment: Azithromycin 1g loading then 500mg OD (oral). IV Ceftriaxone 2g OD for severe/MDR cases. Widal test + blood culture for confirmation.
Common: April–October. Risk highest in areas with unsafe water supply.

=== ACUTE RESPIRATORY INFECTION / PNEUMONIA (Bangladesh) ===
Symptoms: Cough, fever >38°C, rapid breathing, chest pain, sputum (yellow/green = bacterial, clear = viral).
Triage (WHO-adapted):
  - STABLE: Mild cough <7 days, no fever, SpO₂ ≥95%, RR <24/min.
  - URGENT: Fever >38.5°C, RR 24–30/min, SpO₂ 92–94%, unable to complete sentences.
  - EMERGENCY: RR >30/min, SpO₂ <92%, cyanosis, altered consciousness. Call 999 immediately.
Treatment: Viral — Paracetamol, rest, fluids. Bacterial — Amoxicillin 500mg TDS × 5–7 days or Azithromycin 500mg OD. Severe — IV Ceftriaxone + Azithromycin.
Note: Always rule out TB if cough >2 weeks — refer to NTCP centre. Peak: November–February (winter).

=== ACUTE DIARRHOEA / CHOLERA (Bangladesh) ===
Symptoms: Watery stools >3/day, vomiting, abdominal cramps, dehydration (dry mouth, sunken eyes, skin tenting), rice-water stools (cholera).
Triage (WHO Plan):
  - STABLE (Plan A): No dehydration. Home ORS treatment.
  - URGENT (Plan B): 2+ dehydration signs — restlessness, sunken eyes, drinks eagerly, skin tenting. ORS 75ml/kg over 4 hours.
  - EMERGENCY (Plan C): Lethargy/unconscious, unable to drink, >10% weight loss. IV Ringer's Lactate 100ml/kg. Call 999.
Treatment: ORS (1 sachet in 1L safe water). Zinc 20mg OD × 10–14 days for children under 5. Cholera antibiotic: Doxycycline 300mg single dose (adults) or Azithromycin 1g (children/pregnant).
Note: Cholera endemic in Bangladesh, especially post-flood (June–October). High risk: Cox's Bazar, flood-affected areas.

=== CHEST X-RAY FINDINGS (Clinical Context) ===
- Consolidation/Opacity: Indicates pneumonia or fluid accumulation. Classify as Urgent–Emergency depending on extent and SpO₂.
- Pleural Effusion: Fluid in pleural space. Can be from infection, TB, heart failure. Assess with clinical symptoms.
- Cardiomegaly: Enlarged heart shadow. Associated with heart failure — assess for oedema and breathing difficulty.
- Nodule/Mass: May indicate TB or malignancy. Refer to specialist. Not typically an acute emergency unless causing airway compromise.
- Normal: Clear lung fields, no consolidation.

=== GENERAL EMERGENCY NUMBERS (Bangladesh) ===
- National Emergency: 999
- Ambulance (Dhaka): 199
- IEDCR Hotline (Disease Reporting): 16401
- Directorate General of Health Services (DGHS): 16767

IMPORTANT MEDICAL DISCLAIMER: This is a first-level triage support tool only. All outputs must be reviewed by a qualified medical professional. Do not use this as a substitute for clinical examination or medical advice.
`;

async function retrieveMedicalContext(query) {
    // In production: perform vector similarity search in pgvector using query embedding
    // For now, return comprehensive Bangladesh medical protocol context
    console.log(`[RAG] Retrieving context for query: "${query}"`);
    return BANGLADESH_MEDICAL_PROTOCOLS;
}

module.exports = { retrieveMedicalContext };
