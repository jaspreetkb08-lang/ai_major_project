import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import apiRoutes from './routes/apiRoutes.js';

const app = express();

const allowedOrigins = new Set(
  [
    ...env.clientOrigin.split(',').map((o) => o.trim()).filter(Boolean),
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4173',
    'http://127.0.0.1:4173',
  ]
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS origin not allowed: ${origin}`));
      }
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '1mb' }));

app.use('/api', apiRoutes);

app.use((_req, res) => {
  res.status(404).json({
    error: 'NOT_FOUND',
    message: 'API endpoint not found.',
  });
});

export default app;
