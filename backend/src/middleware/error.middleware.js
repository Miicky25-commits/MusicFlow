const errorHandler = (err, req, res, next) => {
  console.error('[API Error]:', err.message || err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erreur interne du serveur';

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode,
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = errorHandler;
