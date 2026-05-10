const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const triageRoutes = require('./api/routes/triage.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Allow requests from the frontend origin (set CORS_ORIGIN in Railway Variables)
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(o => o.trim())
  : ['http://localhost:3000', 'https://mediscan-weld.vercel.app', 'https://mediscan-6oxkiudn3-b1trangers-projects.vercel.app/'];

app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl, Postman)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS policy: origin ${origin} not allowed`));
  },
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/triage', triageRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'Orchestrator Backend Running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
