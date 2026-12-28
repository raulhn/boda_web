import { consultar, modificar } from '../bd/baseDatos.js';
import { ErrorHttp, email, privacidad, telefono, texto } from './validacion.js';

export async function guardarMensaje(datos = {}) {
  privacidad(datos.privacidad);
  await modificar(
    'INSERT INTO MENSAJES (NOMBRE, EMAIL, TELEFONO, MENSAJE, FECHA_ENVIO) VALUES (?, ?, ?, ?, UTC_TIMESTAMP())',
    [
      texto(datos.nombre, 'El nombre'),
      email(datos.email),
      telefono(datos.telefono),
      texto(datos.mensaje, 'El mensaje', { max: 2000 }),
    ],
  );
}

export const obtenerMensajes = () => consultar(
  `SELECT NID_MENSAJE AS id, NOMBRE AS nombre, EMAIL AS email, TELEFONO AS telefono,
          MENSAJE AS mensaje, DATE_FORMAT(FECHA_ENVIO, '%Y-%m-%dT%TZ') AS fecha
     FROM MENSAJES ORDER BY FECHA_ENVIO DESC, NID_MENSAJE DESC`,
);

export async function borrarMensaje(id) {
  const { filas } = await modificar('DELETE FROM MENSAJES WHERE NID_MENSAJE = ?', [id]);
  if (!filas) throw new ErrorHttp(404, 'El mensaje no existe');
}
