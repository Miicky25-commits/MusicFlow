// ============================================
// CONTROLLER STREAMING
// ============================================

import { StreamingService } from '../services/streaming.service.js';

export class StreamingController {
  static async streamSong(req, res) {
    const { songId } = req.params;
    const rangeHeader = req.headers.range;

    try {
      // Simuler la récupération d'une chanson
      const song = {
        id: songId,
        slug: 'test-song',
        audio_file_path: 'test.mp3',
        audio_file_size: 1024 * 1024 * 5,
      };

      const fileSize = song.audio_file_size;
      const range = StreamingService.parseRangeHeader(rangeHeader, fileSize);
      const mimeType = 'audio/mpeg';

      const headers = StreamingService.buildStreamHeaders(fileSize, range, mimeType, song);
      const statusCode = range.isPartial ? 206 : 200;

      res.writeHead(statusCode, headers);
      
      const readStream = StreamingService.createReadStream(
        song.audio_file_path,
        range
      );

      readStream.on('error', (error) => {
        console.error('Erreur de streaming:', error);
        if (!res.headersSent) {
          res.status(500).json({ error: 'STREAM_ERROR' });
        }
      });

      readStream.pipe(res);

      req.on('close', () => {
        readStream.destroy();
      });

    } catch (error) {
      console.error('Erreur:', error);
      return res.status(500).json({
        success: false,
        error: 'STREAM_ERROR',
        message: 'Erreur lors du streaming',
      });
    }
  }
}

export default StreamingController;
