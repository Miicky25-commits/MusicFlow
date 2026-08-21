const db = require('../config/database');

class SongModel {
  static async findAll({ genre, search, limit = 50, offset = 0 } = {}) {
    let query = 'SELECT * FROM songs WHERE is_active = true';
    const params = [];

    if (genre && genre !== 'all') {
      params.push(genre);
      query += ` AND LOWER(genre) = LOWER($${params.length})`;
    }

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (title ILIKE $${params.length} OR artist_name ILIKE $${params.length} OR album_title ILIKE $${params.length})`;
    }

    query += ' ORDER BY play_count DESC, created_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const res = await db.query(query, params);
    return res.rows;
  }

  static async findById(id) {
    const res = await db.query('SELECT * FROM songs WHERE id = $1', [id]);
    return res.rows[0] || null;
  }

  static async incrementPlayCount(id) {
    await db.query('UPDATE songs SET play_count = play_count + 1 WHERE id = $1', [id]);
  }
}

module.exports = SongModel;
