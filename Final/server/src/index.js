const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const triageRoutes = require('./api/routes/triage.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Allow requests from the frontend origin
const allowedOrigins = [
  'http://localhost:3000',
  'https://mediscan-weld.vercel.app'
];

if (process.env.CORS_ORIGIN) {
  allowedOrigins.push(...process.env.CORS_ORIGIN.split(',').map(o => o.trim()));
}

app.use(helmet({
  crossOriginResourcePolicy: false, // Required for cross-origin images/requests
}));

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      console.warn(`Blocked by CORS: ${origin}`);
      callback(new Error(`CORS policy: origin ${origin} not allowed`));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/api/triage', triageRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'Orchestrator Backend Running' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
