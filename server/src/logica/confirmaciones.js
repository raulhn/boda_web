import { consultar, modificar, transaccion } from "../bd/baseDatos.js";
import { ErrorHttp, email, privacidad, telefono, texto } from "./validacion.js";
import * as nodeMail from "./nodemail.js";

const MAX_INT = 2147483647;

export function validarConfirmacion(datos = {}) {
  const asistire = datos.asistire;
  if (asistire !== "S" && asistire !== "N")
    throw new ErrorHttp(400, "Indica si asistirás");
  privacidad(datos.privacidad);
  const asiste = asistire === "S";

  const hijos = asiste ? Number(datos.hijos ?? 0) : 0;
  if (!Number.isInteger(hijos) || hijos < 0 || hijos > MAX_INT) {
    throw new ErrorHttp(400, "El número de hijos no es válido");
  }

  const acompanante =
    asiste && datos.acompanante
      ? {
          nombre: texto(datos.acompanante.nombre, "El nombre del acompañante"),
          primerApellido: texto(
            datos.acompanante.primerApellido,
            "El primer apellido del acompañante",
          ),
          segundoApellido: texto(
            datos.acompanante.segundoApellido,
            "El segundo apellido del acompañante",
            { obligatorio: false },
          ),
          alergias: texto(
            datos.acompanante.alergias,
            "Las alergias del acompañante",
            { max: 255, obligatorio: false },
          ),
        }
      : null;

  return {
    nombre: texto(datos.nombre, "El nombre"),
    primerApellido: texto(datos.primerApellido, "El primer apellido"),
    segundoApellido: texto(datos.segundoApellido, "El segundo apellido", {
      obligatorio: false,
    }),
    asistire,
    email: email(datos.email),
    telefono: telefono(datos.telefono),
    alergias: asiste
      ? texto(datos.alergias, "Las alergias", { max: 255, obligatorio: false })
      : null,
    hijos,
    idempotencyKey: texto(datos.idempotencyKey, "La clave de idempotencia", {
      max: 255,
    }),
    acompanante,
  };
}

export async function registrarConfirmacion(datos) {
  const c = validarConfirmacion(datos);
  try {
    await transaccion(async (bd) => {
      const { insertId } = await bd.query(
        `INSERT INTO CONFIRMACION_ASISTENCIA
          (NOMBRE, PRIMER_APELLIDO, SEGUNDO_APELLIDO, ASISTIRE, EMAIL, TELEFONO,
           ALERGIAS_INTOLERANCIAS, HIJOS, FECHA_CONFIRMACION, IDEMPOTENCY_KEY)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), ?)`,
        [
          c.nombre,
          c.primerApellido,
          c.segundoApellido,
          c.asistire,
          c.email,
          c.telefono,
          c.alergias,
          c.hijos,
          c.idempotencyKey,
        ],
      );
      if (c.acompanante) {
        const a = c.acompanante;
        await bd.query(
          `INSERT INTO ACOMPANANTE
            (NID_CONFIRMACION, NOMBRE, PRIMER_APELLIDO, SEGUNDO_APELLIDO, ALERGIAS_INTOLERANCIAS)
           VALUES (?, ?, ?, ?, ?)`,
          [insertId, a.nombre, a.primerApellido, a.segundoApellido, a.alergias],
        );
      }
    });
  } catch (error) {
    if (error.code !== "ER_DUP_ENTRY") throw error;
    const [previa] = await consultar(
      "SELECT EMAIL AS email FROM CONFIRMACION_ASISTENCIA WHERE IDEMPOTENCY_KEY = ?",
      [c.idempotencyKey],
    );
    // A retry of an already stored submission is a success, not a duplicate
    if (previa?.email === c.email) return { creada: false };
    throw new ErrorHttp(
      409,
      "Ya existe una confirmación con estos datos. Si necesitas cambiarla, contacta con los novios.",
    );
  }

  try {
    const html =
      "<p> Se ha recibido una nueva confirmación de asistencia a la boda. </p>" +
      "<p> <b>Invitado:</b> " +
      c.nombre +
      " " +
      c.primerApellido +
      " " +
      (c.segundoApellido ?? "") +
      "</p>";

    await nodeMail.enviarEmail(
      process.env.RECEIPT_EMAIL_ADDRESS,
      "CONFIRMACIÓN BODA RECIBIDA",
      html,
    );
  } catch (error) {
    console.error("Error al enviar el correo de confirmación:", error);
  }
  return { creada: true };
}

export async function obtenerConfirmaciones() {
  const filas = await consultar(
    `SELECT c.NID_CONFIRMACION AS id, c.NOMBRE AS nombre, c.PRIMER_APELLIDO AS primerApellido,
            c.SEGUNDO_APELLIDO AS segundoApellido, c.ASISTIRE AS asistire, c.EMAIL AS email,
            c.TELEFONO AS telefono, c.ALERGIAS_INTOLERANCIAS AS alergias, c.HIJOS AS hijos,
            DATE_FORMAT(c.FECHA_CONFIRMACION, '%Y-%m-%dT%TZ') AS fecha, a.NOMBRE AS acNombre, a.PRIMER_APELLIDO AS acPrimerApellido,
            a.SEGUNDO_APELLIDO AS acSegundoApellido, a.ALERGIAS_INTOLERANCIAS AS acAlergias
       FROM CONFIRMACION_ASISTENCIA c
       LEFT JOIN ACOMPANANTE a ON a.NID_CONFIRMACION = c.NID_CONFIRMACION
      ORDER BY c.FECHA_CONFIRMACION DESC, c.NID_CONFIRMACION DESC`,
  );
  return filas.map(
    ({
      acNombre,
      acPrimerApellido,
      acSegundoApellido,
      acAlergias,
      ...fila
    }) => ({
      ...fila,
      acompanante: acNombre
        ? [acNombre, acPrimerApellido, acSegundoApellido]
            .filter(Boolean)
            .join(" ")
        : null,
      alergiasAcompanante: acAlergias,
    }),
  );
}

export async function contarAsistentes() {
  const [{ total }] = await consultar(
    `SELECT COALESCE(SUM(1 + c.HIJOS + (a.NID_ACOMPANANTE IS NOT NULL)), 0) AS total
       FROM CONFIRMACION_ASISTENCIA c
       LEFT JOIN ACOMPANANTE a ON a.NID_CONFIRMACION = c.NID_CONFIRMACION
      WHERE c.ASISTIRE = 'S'`,
  );
  return Number(total);
}

export async function borrarConfirmacion(id) {
  const { filas } = await modificar(
    "DELETE FROM CONFIRMACION_ASISTENCIA WHERE NID_CONFIRMACION = ?",
    [id],
  );
  if (!filas) throw new ErrorHttp(404, "La confirmación no existe");
}
