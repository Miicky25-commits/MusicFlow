const UserModel = require('../models/user.model');
const { hashPassword, comparePassword } = require('../utils/password.utils');
const { generateToken } = require('../utils/jwt.utils');

class AuthService {
  static async register({ username, email, password, avatarUrl }) {
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      const error = new Error('Cet email est déjà utilisé.');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await hashPassword(password);
    const user = await UserModel.create({
      username,
      email,
      passwordHash,
      avatarUrl,
      subscriptionPlan: 'free'
    });

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    return { user, token };
  }

  static async login({ email, password }) {
    const user = await UserModel.findByEmail(email);
    if (!user) {
      const error = new Error('Identifiants invalides.');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await comparePassword(password, user.password_hash);
    if (!isMatch) {
      const error = new Error('Identifiants invalides.');
      error.statusCode = 401;
      throw error;
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password_hash, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  static async getCurrentUser(userId) {
    const user = await UserModel.findById(userId);
    if (!user) {
      const error = new Error('Utilisateur non trouvé.');
      error.statusCode = 404;
      throw error;
    }
    return user;
  }
}

module.exports = AuthService;
