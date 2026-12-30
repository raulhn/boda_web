import * as confirmaciones from "../logica/confirmaciones.js";
import * as galeria from "../logica/galeria.js";
import * as mensajes from "../logica/mensajes.js";
import { iniciarSesion } from "../logica/usuarios.js";
import { ErrorHttp, identificador } from "../logica/validacion.js";
import { ACCESS_TOKEN, MAX_AGE_ACCESS_TOKEN } from "../logica/constantes.js";

export async function login(req, res) {
  let token = await iniciarSesion(req.body);

  res.cookie(ACCESS_TOKEN, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: MAX_AGE_ACCESS_TOKEN,
  });

  res.json({ token: await iniciarSesion(req.body) });
}

export async function logout(req, res) {
  res.clearCookie(ACCESS_TOKEN, { path: "/" });
  res.json({ mensaje: "Sesión cerrada" });
}

export async function check(req, res) {
  res.status(200).json({ mensaje: "Ok" });
}

export async function confirmarAsistencia(req, res) {
  const { creada } = await confirmaciones.registrarConfirmacion(req.body);
  res.status(creada ? 201 : 200).json({ mensaje: "Confirmación registrada" });
}

export async function obtenerConfirmaciones(req, res) {
  res.json(await confirmaciones.obtenerConfirmaciones());
}

export async function obtenerNumConfirmaciones(req, res) {
  res.json(await confirmaciones.contarAsistentes());
}

export async function borrarConfirmacion(req, res) {
  await confirmaciones.borrarConfirmacion(identificador(req.params.id));
  res.status(204).end();
}

export async function contacto(req, res) {
  await mensajes.guardarMensaje(req.body);
  res.status(201).json({ mensaje: "Mensaje enviado" });
}

export async function obtenerMensajes(req, res) {
  res.json(await mensajes.obtenerMensajes());
}

export async function borrarMensaje(req, res) {
  await mensajes.borrarMensaje(identificador(req.params.id));
  res.status(204).end();
}

export async function obtenerGaleria(req, res) {
  res.json(await galeria.listarImagenes());
}

export async function subirImagen(req, res) {
  if (!req.file) throw new ErrorHttp(400, "No se ha recibido ninguna imagen");
  res.status(201).json(await galeria.guardarImagen(req.file.buffer));
}

export async function borrarImagen(req, res) {
  await galeria.borrarImagen(req.params.nombre);
  res.status(204).end();
}
