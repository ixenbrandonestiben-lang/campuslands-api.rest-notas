import "dotenv/config";
import { createApp } from "./app.js";
import { pool } from "./config/db.js";

const PORT = process.env.PORT || 7000;
const app = createApp();

async function bootstrap() {
  try {
    const connection = await pool.getConnection();
    connection.release();
    console.log("Conexión exitosa a MySQL");

    const server = app.listen(PORT, () => {
      console.log(`API lista en http://localhost:${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`\nRecibido ${signal}, cerrando servidor...`);
      server.close(async () => {
        await pool.end();
        console.log("Pool de conexiones cerrado");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("No fue posible conectar con MySQL:", error.message);
    process.exit(1);
  }
}

bootstrap();