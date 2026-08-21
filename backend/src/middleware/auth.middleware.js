// ============================================
// MIDDLEWARE D'AUTHENTIFICATION
// ============================================

import { verifyAccessToken, extractTokenFromHeader } from '../utils/jwt.utils.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'AUTHENTICATION_REQUIRED',
        message: 'Token d\'authentification manquant'
      });
    }

    const result = verifyAccessToken(token);
    
    if (!result.valid) {
      const status = result.error === 'TOKEN_EXPIRED' ? 401 : 403;
      return res.status(status).json({
        success: false,
        error: result.error,
        message: result.error === 'TOKEN_EXPIRED' ? 'Le token a expiré' : 'Token invalide'
      });
    }

    req.user = { id: result.data.sub, email: result.data.email };
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'AUTHENTICATION_ERROR',
      message: 'Erreur lors de l\'authentification'
    });
  }
};

export const optionalAuthenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = extractTokenFromHeader(authHeader);

    if (token) {
      const result = verifyAccessToken(token);
      if (result.valid) {
        req.user = { id: result.data.sub, email: result.data.email };
      }
    }
    next();
  } catch (error) {
    next();
  }
};

export default {
  authenticate,
  optionalAuthenticate,
};
