import express from "express";
import cookieParser from "cookie-parser";
import { notaRouter } from "./routes/nota.routes.js";
import { notFoundHandler, errorHandler } from "./middlewares/error.middleware..js";

const API_VERSION = "1.0.0";

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());

  app.use((_req, res, next) => {
    res.set("X-API-Version", API_VERSION);
    next();
  });

  app.get("/health", (_req, res) => {
    res.status(200).json({ estado: "ok", version: API_VERSION });
  });

  app.get("/api/v1/preferencia", (req, res) => {
    res.json({ ultimaCategoria: req.cookies.ultimaCategoria ?? null });
  });

  app.use("/api/v1/notas", notaRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}