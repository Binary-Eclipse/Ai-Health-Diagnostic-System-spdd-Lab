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
        const assessment = await performTriageReasoning(symptoms, context, cnnResults);

        // 3. Extract Triage Level (Mock logic for determining numeric status)
        let level = "Stable";
        if (assessment.toLowerCase().includes("emergency")) level = "Emergency";
        else if (assessment.toLowerCase().includes("urgent")) level = "Urgent";

        res.json({
            status: "success",
            data: {
                triage_level: level,
                assessment: assessment,
                cnn_analysis: cnnResults
            }
        });
    } catch (error) {
        console.error('Triage Processing Error:', error);
        res.status(500).json({ status: "error", message: error.message });
    }
};
