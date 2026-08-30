/**
 * CIPHERSCOPE BACKEND SERVER ENTRYPOINT
 */

import express from 'express';
import cors from 'cors';
import apiRouter from './routes/api.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Log Context Middleware
app.use((req, res, next) => {
  console.log(`[CipherScope API] ${req.method} ${req.path}`);
  next();
});

// Register api v1 routing paths
app.use('/api/v1', apiRouter);

// Start listening
app.listen(port, () => {
  console.log(`[CipherScope Server] Running at http://localhost:${port}`);
});
