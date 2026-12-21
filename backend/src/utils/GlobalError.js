class GlobalError extends Error {
  constructor(message, statusCode = 500, errors = []) {
    super(message);
    this.name = 'GlobalError';
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = GlobalError;