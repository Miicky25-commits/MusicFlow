// ============================================
// CONFIGURATION AUTHENTIFICATION
// ============================================

import dotenv from 'dotenv';
dotenv.config();

export const authConfig = {
  jwt: {
    accessTokenSecret: process.env.JWT_ACCESS_SECRET || 'your-access-secret-key-change-this',
    refreshTokenSecret: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key-change-this',
    accessTokenExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
    refreshTokenExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
    algorithm: 'HS256',
  },
  
  security: {
    bcryptRounds: 12,
    rateLimiting: {
      windowMs: 15 * 60 * 1000,
      max: 100,
      loginMax: 5,
      registerMax: 3,
    },
    passwordMinLength: 8,
    passwordRequirements: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
    }
  },
  
  cookies: {
    refreshTokenName: 'refresh_token',
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
  
  frontend: {
    url: process.env.FRONTEND_URL || 'http://localhost:3000',
    verifyEmailPath: '/verify-email',
    resetPasswordPath: '/reset-password',
  }
};

export default authConfig;
