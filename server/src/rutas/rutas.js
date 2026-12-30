import { Router } from "express";
import multer from "multer";
import { config } from "../config.js";
import * as s from "../servlets/servlets.js";
import { limitar, soloAdministrador } from "./seguridad.js";

export const MAX_IMAGEN = 5 * 1024 * 1024;

export function crearRutas() {
  const rutas = Router();
  const subida = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_IMAGEN, files: 1 },
  });
  const limiteLogin = limitar(config.limites.login);
  const limiteFormularios = limitar(config.limites.formularios);

  rutas.use(limitar(config.limites.general));

  rutas.get("/", s.check);
  rutas.post("/login", limiteLogin, s.login);
  rutas.post("/logout", s.logout);
  rutas.post("/confirmar-asistencia", limiteFormularios, s.confirmarAsistencia);
  rutas.post("/contacto", limiteFormularios, s.contacto);
  rutas.get("/num-confirmaciones", s.obtenerNumConfirmaciones);
  rutas.get("/galeria", s.obtenerGaleria);

  rutas.get("/confirmaciones", soloAdministrador, s.obtenerConfirmaciones);
  rutas.delete("/confirmaciones/:id", soloAdministrador, s.borrarConfirmacion);
  rutas.get("/mensajes", soloAdministrador, s.obtenerMensajes);
  rutas.delete("/mensajes/:id", soloAdministrador, s.borrarMensaje);
  rutas.post(
    "/galeria",
    soloAdministrador,
    subida.single("imagen"),
    s.subirImagen,
  );
  rutas.delete("/galeria/:nombre", soloAdministrador, s.borrarImagen);

  return rutas;
}
