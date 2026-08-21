import AuthService from '../services/auth.service.js';

export class AuthController {
  static async register(req, res, next) {
    try {
      const { username, email, password, avatarUrl } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ error: 'Nom d’utilisateur, email et mot de passe requis.' });
      }

      const result = await AuthService.register({ username, email, password, avatarUrl });
      res.status(201).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Email et mot de passe requis.' });
      }

      const result = await AuthService.login({ email, password });
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  static async me(req, res, next) {
    try {
      const user = await AuthService.getCurrentUser(req.user.id);
      res.status(200).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  }
}

export default AuthController;
