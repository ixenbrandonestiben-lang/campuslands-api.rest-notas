import { AppError } from "../errors/app-error.js";

export function notFoundHandler(req, res, next) {
  next(new AppError("Ruta no encontrada", 404));
}

export function errorHandler(err, _req, res, _next) {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const payload = {
    error: err.message || "Error interno del servidor",
  };

  if (err.details) payload.details = err.details;
  if (statusCode === 500) console.error(err);

  res.status(statusCode).json(payload);
}