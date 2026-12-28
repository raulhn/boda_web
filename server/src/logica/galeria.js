import { randomUUID } from 'node:crypto';
import { mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { config } from '../config.js';
import { ErrorHttp } from './validacion.js';

const FORMATOS = ['jpeg', 'png', 'webp'];
const NOMBRE_VALIDO = /^[0-9a-f-]{36}\.jpg$/;

export async function guardarImagen(contenido) {
  let salida;
  try {
    const { format } = await sharp(contenido).metadata();
    if (!FORMATOS.includes(format)) throw new Error('formato');
    // Re-encoding drops EXIF metadata, including GPS position
    salida = await sharp(contenido)
      .rotate()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 85 })
      .toBuffer();
  } catch {
    throw new ErrorHttp(400, 'Solo se admiten imágenes JPEG, PNG o WebP válidas');
  }
  const nombre = `${randomUUID()}.jpg`;
  await mkdir(config.dirSubidas, { recursive: true });
  await writeFile(path.join(config.dirSubidas, nombre), salida);
  return { nombre, url: `/uploads/${nombre}` };
}

export async function listarImagenes() {
  await mkdir(config.dirSubidas, { recursive: true });
  const nombres = (await readdir(config.dirSubidas)).filter((n) => NOMBRE_VALIDO.test(n));
  const imagenes = await Promise.all(nombres.map(async (nombre) => ({
    nombre,
    url: `/uploads/${nombre}`,
    fecha: (await stat(path.join(config.dirSubidas, nombre))).mtimeMs,
  })));
  return imagenes.sort((a, b) => a.fecha - b.fecha).map(({ nombre, url }) => ({ nombre, url }));
}

export async function borrarImagen(nombre) {
  if (!NOMBRE_VALIDO.test(nombre)) throw new ErrorHttp(400, 'Nombre de imagen no válido');
  try {
    await unlink(path.join(config.dirSubidas, nombre));
  } catch (error) {
    if (error.code === 'ENOENT') throw new ErrorHttp(404, 'La imagen no existe');
    throw error;
  }
}
