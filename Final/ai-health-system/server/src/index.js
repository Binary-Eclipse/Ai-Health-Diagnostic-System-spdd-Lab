const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const triageRoutes = require('./api/routes/triage.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/triage', triageRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'Orchestrator Backend Running' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
