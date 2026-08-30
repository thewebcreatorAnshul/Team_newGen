/**
 * CIPHERSCOPE BACKEND SERVER ENTRYPOINT
 */

import express from 'express';
import cors from 'cors';
import { runMigrations } from './db/migrations.js';
import { requestMiddleware } from './middleware/request.js';
import apiRouter from './routes/api.js';

// Boot database tables schemas and seeds
runMigrations();

const app = express();
/* global process */
const port = process.env.PORT || 3001;

app.use(cors());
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

// Start listening
app.listen(port, () => {
  console.log(`[CipherScope Server] Running at http://localhost:${port}`);
});
