import { rateLimit } from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { ROL_ADMIN } from '../logica/usuarios.js';
import { ErrorHttp } from '../logica/validacion.js';

export const limitar = (limit) => rateLimit({
  windowMs: 60_000,
  limit,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Demasiadas solicitudes. Espera un minuto e inténtalo de nuevo.' },
});

export function soloAdministrador(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');
  let datos;
  try {
    if (tipo !== 'Bearer') throw new Error('sin token');
    datos = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new ErrorHttp(401, 'Sesión no válida o caducada');
  }
  if (datos.rol !== ROL_ADMIN) throw new ErrorHttp(403, 'No tienes permiso');
  next();
}
