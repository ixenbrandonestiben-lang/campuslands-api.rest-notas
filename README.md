# Campuslands API — Notas

API REST para gestión de notas académicas. Arquitectura MVC + DTO + Service + Model, orientada a objetos.

## Stack
- Node.js (ES Modules)
- Express 5
- MySQL 8 (mysql2/promise)
- express-validator
- cookie-parser

## Requisitos
- Node.js >= 20
- MySQL >= 8

## Instalación
1. Clonar el repositorio
2. `npm install`
3. Copiar `.env.example` a `.env` y completar credenciales
4. Ejecutar `database/schema.sql` en MySQL
5. `npm run dev`

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/health` | Estado del servicio |
| GET | `/api/v1/preferencia` | Última categoría en cookie |
| POST | `/api/v1/notas` | Crear nota |
| GET | `/api/v1/notas` | Listar notas |
| GET | `/api/v1/notas/:id` | Obtener nota por id |
| PATCH | `/api/v1/notas/:id` | Actualizar nota |
| DELETE | `/api/v1/notas/:id` | Eliminar nota |

## Autor
Estiben Ixén — Campuslands Stack