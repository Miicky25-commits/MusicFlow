const db = require('../config/database');

class PlaylistModel {
  static async findByUserId(userId) {
    const res = await db.query(
      `SELECT p.*, COUNT(ps.song_id)::int as total_songs
       FROM playlists p
       LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id
       WHERE p.user_id = $1
       GROUP BY p.id
       ORDER BY p.updated_at DESC`,
      [userId]
    );
    return res.rows;
  }

  static async findById(id) {
    const playlistRes = await db.query('SELECT * FROM playlists WHERE id = $1', [id]);
    if (!playlistRes.rows[0]) return null;

    const songsRes = await db.query(
      `SELECT s.*, ps.position, ps.added_at
       FROM playlist_songs ps
       JOIN songs s ON ps.song_id = s.id
       WHERE ps.playlist_id = $1
       ORDER BY ps.position ASC`,
      [id]
    );

    return {
      ...playlistRes.rows[0],
      songs: songsRes.rows
    };
  }

  static async create({ userId, title, description, coverUrl }) {
    const res = await db.query(
      `INSERT INTO playlists (user_id, title, description, cover_url)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, title, description, coverUrl]
    );
    return res.rows[0];
  }

  static async addSong(playlistId, songId, position) {
    const res = await db.query(
      `INSERT INTO playlist_songs (playlist_id, song_id, position)
       VALUES ($1, $2, $3)
       ON CONFLICT (playlist_id, song_id) DO NOTHING
       RETURNING *`,
      [playlistId, songId, position]
    );
    return res.rows[0];
  }
}

module.exports = PlaylistModel;
