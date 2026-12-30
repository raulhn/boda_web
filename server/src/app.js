import express from "express";
import helmet from "helmet";
import multer from "multer";
import path from "node:path";
import { config } from "./config.js";
import { crearRutas } from "./rutas/rutas.js";
import cookieParser from "cookie-parser";
import "dotenv/config";

export function crearApp() {
  const app = express();
  app.set("trust proxy", config.proxies);
  app.use(helmet());
  app.use(cookieParser());
  app.use(
    "/uploads",
    express.static(path.resolve(config.dirSubidas), { maxAge: "7d" }),
  );
  app.use(express.json({ limit: "20kb" }));
  app.use("/api", crearRutas());
  app.use((req, res) => res.status(404).json({ error: "No encontrado" }));

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error instanceof multer.MulterError) {
      return res
        .status(400)
        .json({ error: "La imagen supera los 5 MB o el envío no es válido" });
    }
    const estado = error.estado ?? error.status ?? 500;
    if (estado >= 500) console.error(error);
    let mensaje = error.message;
    if (estado >= 500) mensaje = "Error interno del servidor";
    else if (!error.estado) mensaje = "Solicitud no válida";
    res.status(estado).json({ error: mensaje });
  });

  return app;
}
