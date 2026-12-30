export class ErrorApi extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

async function pedir(ruta, { metodo = "GET", cuerpo, token } = {}) {
  const cabeceras = {};
  if (token) cabeceras.Authorization = `Bearer ${token}`;
  const esFichero = cuerpo instanceof FormData;
  if (cuerpo && !esFichero) cabeceras["Content-Type"] = "application/json";

  let respuesta;
  try {
    respuesta = await fetch(`/api${ruta}`, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo && !esFichero ? JSON.stringify(cuerpo) : cuerpo,
    });
  } catch {
    throw new ErrorApi(
      0,
      "No se ha podido conectar. Comprueba tu conexión e inténtalo de nuevo.",
    );
  }
  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new ErrorApi(
      respuesta.status,
      datos?.error ?? "Ha ocurrido un error. Inténtalo más tarde.",
    );
  }
  return datos;
}

export const iniciarSesion = (usuario, password) =>
  pedir("/login", { metodo: "POST", cuerpo: { usuario, password } });

export const logout = () => pedir("/logout", { metodo: "POST", cuerpo: {} });
export const confirmarAsistencia = (cuerpo) =>
  pedir("/confirmar-asistencia", { metodo: "POST", cuerpo });
export const enviarMensaje = (cuerpo) =>
  pedir("/contacto", { metodo: "POST", cuerpo });
export const obtenerNumConfirmaciones = () => pedir("/num-confirmaciones");
export const obtenerGaleria = () => pedir("/galeria");

export const obtenerConfirmaciones = (token) =>
  pedir("/confirmaciones", { token });
export const obtenerMensajes = (token) => pedir("/mensajes", { token });
export const borrarConfirmacion = (id, token) =>
  pedir(`/confirmaciones/${id}`, { metodo: "DELETE", token });
export const borrarMensaje = (id, token) =>
  pedir(`/mensajes/${id}`, { metodo: "DELETE", token });
export const borrarImagen = (nombre, token) =>
  pedir(`/galeria/${nombre}`, { metodo: "DELETE", token });

export function subirImagen(fichero, token) {
  const cuerpo = new FormData();
  cuerpo.append("imagen", fichero);
  return pedir("/galeria", { metodo: "POST", cuerpo, token });
}
