export class ActualizarNotaDTO {
  constructor(body) {
    if (body.titulo !== undefined) this.titulo = body.titulo;
    if (body.contenido !== undefined) this.contenido = body.contenido;
    if (body.categoria !== undefined) this.categoria = body.categoria;
  }
}