const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Uses Gemini 1.5 Flash to perform triage reasoning based on symptoms and RAG context.
 */
async function performTriageReasoning(symptoms, context, cnnResults) {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
    Role: Expert Medical Triage Assistant for the Bangladesh region.
    
    Patient Symptoms: "${symptoms}"
    CNN X-ray Analysis: ${JSON.stringify(cnnResults)}
    Relevant Medical Protocols: "${context}"

    Task:
    1. Analyze the symptoms and X-ray findings.
    2. Classify the case STRICTLY as "Stable", "Urgent", or "Emergency".
    3. Provide reasoning in both English and Bengali.
    4. If "Emergency", list immediate first-aid steps.

    Important: Always include a medical disclaimer.
    You must output ONLY a valid JSON object in exactly this format:
    {
      "triageLevel": "Stable" | "Urgent" | "Emergency",
      "assessment": "Your full reasoning and disclaimer here..."
    }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
}

module.exports = { performTriageReasoning };
