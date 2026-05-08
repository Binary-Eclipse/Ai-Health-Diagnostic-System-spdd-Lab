const { performTriageReasoning } = require('../../services/gemini.service');
const { retrieveMedicalContext } = require('../../services/rag.service');
const { diagnoseXray } = require('../../services/aiBridge.service');

exports.processTriage = async (req, res) => {
    try {
        const { symptoms } = req.body;
        const file = req.file;

        let cnnResults = null;
        if (file) {
            cnnResults = await diagnoseXray(file.buffer, file.originalname);
        }

        // 1. Retrieve RAG context
        const context = await retrieveMedicalContext(symptoms);

        // 2. Perform Gemini Reasoning
        const rawAssessment = await performTriageReasoning(symptoms, context, cnnResults);

        // 3. Extract Triage Level (Parse JSON)
        let level = "Stable";
        let assessmentText = rawAssessment;
        try {
            // Clean markdown code blocks if present
            const cleanJson = rawAssessment.replace(/```json\n?|\n?```/g, '').trim();
            const parsed = JSON.parse(cleanJson);
            if (parsed.triageLevel) level = parsed.triageLevel;
            if (parsed.assessment) assessmentText = parsed.assessment;
        } catch (e) {
            console.error("Failed to parse Gemini JSON:", e);
            // Fallback logic
            if (rawAssessment.toLowerCase().includes("emergency")) level = "Emergency";
            else if (rawAssessment.toLowerCase().includes("urgent")) level = "Urgent";
        }

        res.json({
            status: "success",
            data: {
                triage_level: level,
                assessment: assessmentText,
                cnn_analysis: cnnResults
            }
        });
    } catch (error) {
        console.error('Triage Processing Error:', error);
        res.status(500).json({ status: "error", message: error.message });
    }
};
