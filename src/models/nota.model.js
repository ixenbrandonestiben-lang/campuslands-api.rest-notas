import { pool } from "../config/db.js";

export class NotaModel {
  static TABLE = "notas";

  static async create({ titulo, contenido, categoria }) {
    const [result] = await pool.query(
      `INSERT INTO ${this.TABLE} (titulo, contenido, categoria) VALUES (?, ?, ?)`,
      [titulo, contenido, categoria]
    );
    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await pool.query(
      `SELECT * FROM ${this.TABLE} ORDER BY createdAt DESC`
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      `SELECT * FROM ${this.TABLE} WHERE id = ?`,
      [id]
    );
    return rows[0] ?? null;
  }

  static async update(id, data) {
    const fields = Object.keys(data);
    if (fields.length === 0) return this.findById(id);

    const setClause = fields.map((f) => `${f} = ?`).join(", ");
    const values = [...fields.map((f) => data[f]), id];

    const [result] = await pool.query(
      `UPDATE ${this.TABLE} SET ${setClause} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) return null;
    return this.findById(id);
  }

  static async delete(id) {
    const [result] = await pool.query(
      `DELETE FROM ${this.TABLE} WHERE id = ?`,
      [id]
    );
    return result.affectedRows > 0;
  }
}