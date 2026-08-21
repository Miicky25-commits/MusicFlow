// ============================================
// CONFIGURATION STREAMING AUDIO
// ============================================

import dotenv from 'dotenv';
dotenv.config();

export const streamingConfig = {
  chunkSize: parseInt(process.env.STREAM_CHUNK_SIZE) || 1024 * 1024,
  
  supportedFormats: ['mp3', 'flac', 'wav', 'aac', 'ogg', 'm4a'],
  
  mimeTypes: {
    mp3: 'audio/mpeg',
    flac: 'audio/flac',
    wav: 'audio/wav',
    aac: 'audio/aac',
    ogg: 'audio/ogg',
    m4a: 'audio/mp4',
  },
  
  cache: {
    maxAge: 60 * 60 * 24,
    public: true,
  },
  
  limits: {
    maxFileSize: 50 * 1024 * 1024,
    maxBitrate: 320,
  },
  
  storage: {
    type: process.env.STORAGE_TYPE || 'local',
    localPath: process.env.STORAGE_LOCAL_PATH || './storage/audio',
    s3Bucket: process.env.S3_BUCKET,
    s3Region: process.env.S3_REGION || 'eu-west-1',
    cloudFrontUrl: process.env.CLOUDFRONT_URL || null,
  },
};

export default streamingConfig;
