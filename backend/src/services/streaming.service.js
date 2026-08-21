// ============================================
// SERVICE DE STREAMING AUDIO
// ============================================

import fs from 'fs';
import { createReadStream } from 'fs';
import path from 'path';
import { streamingConfig } from '../config/streaming.config.js';

export class StreamingService {
  static parseRangeHeader(rangeHeader, fileSize) {
    if (!rangeHeader) {
      return { start: 0, end: fileSize - 1, contentLength: fileSize, isPartial: false };
    }

    const match = rangeHeader.match(/bytes=(\d+)-(\d*)/);
    if (!match) {
      return { start: 0, end: fileSize - 1, contentLength: fileSize, isPartial: false };
    }

    let start = parseInt(match[1], 10);
    let end = match[2] ? parseInt(match[2], 10) : fileSize - 1;

    if (isNaN(start)) start = 0;
    if (isNaN(end)) end = fileSize - 1;
    if (start >= fileSize) start = 0;
    if (end >= fileSize) end = fileSize - 1;
    if (start > end) [start, end] = [end, start];

    const maxChunkSize = streamingConfig.chunkSize * 10;
    if (end - start + 1 > maxChunkSize) {
      end = start + maxChunkSize - 1;
      if (end >= fileSize) end = fileSize - 1;
    }

    return { start, end, contentLength: end - start + 1, isPartial: true };
  }

  static createReadStream(filePath, range) {
    const fullPath = path.join(streamingConfig.storage.localPath, filePath);
    return createReadStream(fullPath, {
      start: range.start,
      end: range.end,
      highWaterMark: streamingConfig.chunkSize,
    });
  }

  static buildStreamHeaders(fileSize, range, mimeType, song) {
    const headers = {
      'Content-Type': mimeType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': `public, max-age=${streamingConfig.cache.maxAge}`,
      'Content-Disposition': `inline; filename="${song.slug}.mp3"`,
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Access-Control-Allow-Headers': 'Range, Content-Range, Accept-Ranges',
      'Access-Control-Expose-Headers': 'Content-Range, Accept-Ranges, Content-Length',
    };

    if (range.isPartial) {
      headers['Content-Range'] = `bytes ${range.start}-${range.end}/${fileSize}`;
      headers['Content-Length'] = range.contentLength;
    } else {
      headers['Content-Length'] = fileSize;
    }

    return headers;
  }
}

export default StreamingService;
