import { CrearNotaDTO } from "../dtos/crear-nota.dto.js";
import { ActualizarNotaDTO } from "../dtos/actualizar-nota.dto.js";
import { notaService } from "../services/nota.service.js";

export class NotaController {
  create = async (req, res, next) => {
    try {
      const nota = await notaService.create(new CrearNotaDTO(req.body));
      res.cookie("ultimaCategoria", nota.categoria, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60,
      });
      res.status(201).json({ data: nota });
    } catch (error) {
      next(error);
    }
  };

  list = async (req, res, next) => {
    try {
      const notas = await notaService.list();
      res.json({ data: notas });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req, res, next) => {
    try {
      const nota = await notaService.getById(req.params.id);
      res.json({ data: nota });
    } catch (error) {
      next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const nota = await notaService.update(
        req.params.id,
        new ActualizarNotaDTO(req.body)
      );
      res.json({ data: nota });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req, res, next) => {
    try {
      await notaService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

export const notaController = new NotaController();