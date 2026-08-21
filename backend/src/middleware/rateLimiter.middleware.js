// In-memory simple token-bucket rate limiter for streaming & auth endpoints
const requestCounts = new Map();

const rateLimiter = (options = { windowMs: 60 * 1000, max: 120 }) => {
  return (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress || '127.0.0.1';
    const now = Date.now();

    const record = requestCounts.get(ip) || { count: 0, resetTime: now + options.windowMs };

    if (now > record.resetTime) {
      record.count = 1;
      record.resetTime = now + options.windowMs;
    } else {
      record.count += 1;
    }

    requestCounts.set(ip, record);

    res.setHeader('X-RateLimit-Limit', options.max);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, options.max - record.count));
    res.setHeader('X-RateLimit-Reset', Math.ceil(record.resetTime / 1000));

    if (record.count > options.max) {
      return res.status(429).json({
        success: false,
        error: 'Trop de requêtes. Veuillez patienter avant de réessayer.'
      });
    }

    next();
  };
};

module.exports = rateLimiter;
