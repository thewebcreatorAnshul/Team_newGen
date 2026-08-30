import crypto from 'node:crypto';

export const requestMiddleware = (req, res, next) => {
  // Generate Request ID
  req.id = crypto.randomUUID();
  res.setHeader('X-Request-ID', req.id);

  const startTime = Date.now();

  // Attach standardized JSON wrapper helper methods to response object
  res.success = (data = {}, meta = {}) => {
    res.json({
      success: true,
      data,
      error: null,
      meta: {
        requestId: req.id,
        timestamp: new Date().toISOString(),
        ...meta
      }
    });
  };

  res.error = (code, message, status = 400) => {
    res.status(status).json({
      success: false,
      data: null,
      error: {
        code,
        message
      },
      meta: {
        requestId: req.id,
        timestamp: new Date().toISOString()
      }
    });
  };

  // Structured request completion logger
  res.on('finish', () => {
    const durationMs = Date.now() - startTime;
    console.log(
      `[${new Date().toISOString()}] INFO [REQ-${req.id.substring(0, 8)}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${durationMs}ms)`
    );
  });

  next();
};
