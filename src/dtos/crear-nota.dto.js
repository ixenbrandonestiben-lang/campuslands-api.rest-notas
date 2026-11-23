export class CrearNotaDTO {
  constructor(body) {
    this.titulo = body.titulo;
    this.contenido = body.contenido;
    this.categoria = body.categoria;
  }
}