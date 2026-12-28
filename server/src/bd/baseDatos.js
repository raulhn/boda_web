import { pool } from './conexion.js';

export const consultar = (sql, params = []) => pool.query(sql, params);

export async function modificar(sql, params = []) {
  const { affectedRows, insertId } = await pool.query(sql, params);
  return { filas: affectedRows, id: insertId };
}

export async function transaccion(trabajo) {
  const conexion = await pool.getConnection();
  try {
    await conexion.beginTransaction();
    const resultado = await trabajo(conexion);
    await conexion.commit();
    return resultado;
  } catch (error) {
    await conexion.rollback();
    throw error;
  } finally {
    await conexion.release();
  }
}
