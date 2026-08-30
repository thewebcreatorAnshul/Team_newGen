/**
 * CIPHERSCOPE BACKEND SERVER ENTRYPOINT
 */

import express from 'express';
import cors from 'cors';
import { runMigrations } from './db/migrations.js';
import { requestMiddleware } from './middleware/request.js';
import apiRouter from './routes/api.js';

// Boot database tables schemas and seeds
await runMigrations();

const app = express();
/* global process */
const port = process.env.PORT || 3001;

const allowedOrigins = [
  'https://team-new-gen.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5000'
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    const isAllowed = allowedOrigins.includes(origin) || origin.endsWith('.vercel.app');
    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-user-id', 'x-org-id'],
  credentials: true
}));
app.use(express.json());

// Request tracer & standard JSON responders middleware
app.use(requestMiddleware);

// Register api v1 routing paths
app.use('/api/v1', apiRouter);

// Global Error Handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(`[REQ-${req.id || 'N/A'}] Unhandled error:`, err);
  res.error('INTERNAL_SERVER_ERROR', err.message || 'An unexpected error occurred.', 500);
});

export default app;

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`[CipherScope Server] Running at http://localhost:${port}`);
  });
}
