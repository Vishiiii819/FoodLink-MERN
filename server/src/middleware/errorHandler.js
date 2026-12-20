function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  error.code = 'ROUTE_NOT_FOUND';
  next(error);
}

function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'An unexpected server error occurred.';
  let code = error.code || 'INTERNAL_ERROR';

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors).map(item => item.message).join(' ');
    code = 'VALIDATION_ERROR';
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = 'A record with this information already exists.';
    code = 'DUPLICATE_RECORD';
  }

  if (error.name === 'CastError') {
    statusCode = 400;
    message = 'The supplied identifier is invalid.';
    code = 'INVALID_ID';
  }

  if (error.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Request body contains invalid JSON.';
    code = 'INVALID_JSON';
  }

  if (error.type === 'entity.too.large') {
    statusCode = 413;
    message = 'Request body is too large.';
    code = 'PAYLOAD_TOO_LARGE';
  }

  if (process.env.NODE_ENV === 'production' && statusCode >= 500) {
    message = 'An unexpected server error occurred.';
    code = 'INTERNAL_ERROR';
  }

  if (process.env.NODE_ENV !== 'production' && statusCode >= 500) {
    process.stderr.write(`${error.stack || error.message}\n`);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message
    }
  });
}

module.exports = { notFound, errorHandler };
