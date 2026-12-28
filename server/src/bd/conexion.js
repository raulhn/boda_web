import mariadb from 'mariadb';
import { config } from '../config.js';

export const pool = mariadb.createPool({
  ...config.db,
  connectionLimit: 5,
  insertIdAsNumber: true,
  bigIntAsNumber: true,
  decimalAsNumber: true,
});
