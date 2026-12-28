import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { consultar, modificar } from '../bd/baseDatos.js';
import { config } from '../config.js';
import { ErrorHttp } from './validacion.js';

export const ROL_ADMIN = 'Administrador';
const COSTE = 12;
// Compared against when the user does not exist, so both cases take the same time
const HASH_SENUELO = bcrypt.hashSync('usuario-inexistente', COSTE);

export async function crearAdministradorInicial() {
  const { usuario, password } = config.admin;
  if (!usuario || !password) return;
  if (password.length < 10 || Buffer.byteLength(password) > 72) {
    throw new Error('ADMIN_PASSWORD debe tener entre 10 caracteres y 72 bytes');
  }
  const existentes = await consultar('SELECT 1 FROM USUARIOS WHERE USUARIO = ?', [usuario]);
  if (existentes.length) return;
  await modificar(
    'INSERT INTO USUARIOS (USUARIO, PASSWORD, NID_ROL) SELECT ?, ?, NID_ROL FROM ROLES WHERE NOMBRE_ROL = ?',
    [usuario, await bcrypt.hash(password, COSTE), ROL_ADMIN],
  );
}

export async function iniciarSesion({ usuario, password } = {}) {
  if (typeof usuario !== 'string' || typeof password !== 'string') {
    throw new ErrorHttp(400, 'Usuario y contraseña son obligatorios');
  }
  const [fila] = await consultar(
    `SELECT u.NID_USUARIO AS id, u.PASSWORD AS hash, r.NOMBRE_ROL AS rol
       FROM USUARIOS u JOIN ROLES r ON r.NID_ROL = u.NID_ROL WHERE u.USUARIO = ?`,
    [usuario],
  );
  const correcta = await bcrypt.compare(password, fila?.hash ?? HASH_SENUELO);
  if (!fila || !correcta) throw new ErrorHttp(401, 'Usuario o contraseña incorrectos');
  return jwt.sign({ sub: String(fila.id), rol: fila.rol }, config.jwtSecret, { expiresIn: '2h' });
}
