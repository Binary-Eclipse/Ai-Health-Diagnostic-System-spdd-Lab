const axios = require('axios');
const FormData = require('form-data');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

async function diagnoseXray(fileBuffer, filename) {
    const form = new FormData();
    form.append('file', fileBuffer, { filename });

    try {
        const response = await axios.post(`${AI_SERVICE_URL}/diagnose-xray`, form, {
            headers: form.getHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error('AI Bridge Error:', error.message);
        return { prediction: 'Unavailable', confidence: 0, anomalies: ['Service Error'] };
    }
}

module.exports = { diagnoseXray };
