import { Router } from "express";
import { notaController } from "../controllers/nota.controller.js";
import {
  validarCrearNota,
  validarActualizarNota,
  validarNotaId,
} from "../validators/nota.validator.js";

export const notaRouter = Router();

notaRouter.post("/", validarCrearNota, notaController.create);
notaRouter.get("/", notaController.list);
notaRouter.get("/:id", validarNotaId, notaController.getById);
notaRouter.patch("/:id", validarNotaId, validarActualizarNota, notaController.update);
notaRouter.delete("/:id", validarNotaId, notaController.delete);