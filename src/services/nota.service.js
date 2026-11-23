import { NotaModel } from "../models/nota.model.js";
import { NotFoundError } from "../errors/app-error.js";

export class NotaService {
  async create(dto) {
    return NotaModel.create(dto);
  }

  async list() {
    return NotaModel.findAll();
  }

  async getById(id) {
    const nota = await NotaModel.findById(id);
    if (!nota) throw new NotFoundError("Nota");
    return nota;
  }

  async update(id, dto) {
    const nota = await NotaModel.update(id, dto);
    if (!nota) throw new NotFoundError("Nota");
    return nota;
  }

  async delete(id) {
    const deleted = await NotaModel.delete(id);
    if (!deleted) throw new NotFoundError("Nota");
  }
}

export const notaService = new NotaService();