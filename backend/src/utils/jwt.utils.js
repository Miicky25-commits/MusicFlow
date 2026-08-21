// ============================================
// UTILITAIRES JWT
// ============================================

import jwt from 'jsonwebtoken';
import { authConfig } from '../config/auth.config.js';

export const generateAccessToken = (userId, email) => {
  return jwt.sign(
    { sub: userId, email, type: 'access' },
    authConfig.jwt.accessTokenSecret,
    { expiresIn: authConfig.jwt.accessTokenExpiry, algorithm: authConfig.jwt.algorithm }
  );
};

export const generateRefreshToken = (userId, email) => {
  return jwt.sign(
    { sub: userId, email, type: 'refresh' },
    authConfig.jwt.refreshTokenSecret,
    { expiresIn: authConfig.jwt.refreshTokenExpiry, algorithm: authConfig.jwt.algorithm }
  );
};

export const verifyAccessToken = (token) => {
  try {
    const decoded = jwt.verify(token, authConfig.jwt.accessTokenSecret);
    return { valid: true, data: decoded };
  } catch (error) {
    return { 
      valid: false, 
      error: error.name === 'TokenExpiredError' ? 'TOKEN_EXPIRED' : 'INVALID_TOKEN' 
    };
  }
};

export const verifyRefreshToken = (token) => {
  try {
    const decoded = jwt.verify(token, authConfig.jwt.refreshTokenSecret);
    return { valid: true, data: decoded };
  } catch (error) {
    return { 
      valid: false, 
      error: error.name === 'TokenExpiredError' ? 'REFRESH_TOKEN_EXPIRED' : 'INVALID_REFRESH_TOKEN' 
    };
  }
};

export const extractTokenFromHeader = (authorizationHeader) => {
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return null;
  }
  return authorizationHeader.substring(7);
};

export default {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  extractTokenFromHeader,
};
