import { body, param, validationResult } from "express-validator";
import { ValidationError } from "../errors/app-error.js";

const handleValidation = (req, _res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ValidationError(errors.array()));
  }
  next();
};

export const validarCrearNota = [
  body("titulo").trim().isLength({ min: 3, max: 60 })
    .withMessage("El título debe tener entre 3 y 60 caracteres"),
  body("contenido").trim().isLength({ min: 1, max: 280 })
    .withMessage("El contenido debe tener entre 1 y 280 caracteres"),
  body("categoria").isIn(["clase", "tarea", "idea"])
    .withMessage("Categoría no válida"),
  handleValidation,
];

export const validarActualizarNota = [
  body("titulo").optional().trim().isLength({ min: 3, max: 60 }),
  body("contenido").optional().trim().isLength({ min: 1, max: 280 }),
  body("categoria").optional().isIn(["clase", "tarea", "idea"]),
  handleValidation,
];

export const validarNotaId = [
  param("id").isInt({ min: 1 }).withMessage("El id no es válido"),
  handleValidation,
];