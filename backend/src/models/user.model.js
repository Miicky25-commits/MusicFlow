const db = require('../config/database');

class UserModel {
  static async findByEmail(email) {
    const res = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return res.rows[0] || null;
  }

  static async findById(id) {
    const res = await db.query('SELECT id, username, email, avatar_url, role, subscription_plan, created_at FROM users WHERE id = $1', [id]);
    return res.rows[0] || null;
  }

  static async create({ username, email, passwordHash, avatarUrl = null, subscriptionPlan = 'free' }) {
    const res = await db.query(
      `INSERT INTO users (username, email, password_hash, avatar_url, subscription_plan)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, username, email, avatar_url, role, subscription_plan, created_at`,
      [username, email, passwordHash, avatarUrl, subscriptionPlan]
    );
    return res.rows[0];
  }
}

module.exports = UserModel;
