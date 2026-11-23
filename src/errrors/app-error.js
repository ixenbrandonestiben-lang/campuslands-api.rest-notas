export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends AppError {
  constructor(resource = "Recurso") {
    super(`${resource} no encontrado`, 404);
  }
}

export class ValidationError extends AppError {
  constructor(errors) {
    super("Datos de entrada inválidos", 400);
    this.details = errors;
  }
}

export class BadRequestError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}