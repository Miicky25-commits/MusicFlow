// ============================================
// ROUTES STREAMING
// ============================================

import express from 'express';
import { StreamingController } from '../controllers/streaming.controller.js';
import { optionalAuthenticate } from '../middleware/auth.middleware.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const streamLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: {
    success: false,
    error: 'TOO_MANY_STREAM_REQUESTS',
    message: 'Trop de requêtes de streaming',
  },
});

router.get(
  '/:songId',
  streamLimiter,
  optionalAuthenticate,
  StreamingController.streamSong
);

router.options('/:songId', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Range, Content-Range, Accept-Ranges, Authorization');
  res.sendStatus(204);
});

export default router;
