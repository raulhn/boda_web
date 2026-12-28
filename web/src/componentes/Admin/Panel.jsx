import { useCallback, useEffect, useState } from 'react';
import { useDatos } from '../../hooks/useDatos.js';
import * as api from '../../servicios/api.js';
import { Boton, Card, ComboBox, DataTable, Imagen } from '../comunes/comunes.jsx';

const fecha = (iso) => new Date(iso).toLocaleString('es-ES', { timeZone: 'Europe/Madrid' });

const COLUMNAS_CONFIRMACIONES = [
  { titulo: 'Nombre', valor: (f) => f.nombre },
  { titulo: 'Primer apellido', valor: (f) => f.primerApellido },
  { titulo: 'Segundo apellido', valor: (f) => f.segundoApellido },
  { titulo: 'Asiste', valor: (f) => (f.asistire === 'S' ? 'Sí' : 'No') },
  { titulo: 'Acompañante', valor: (f) => f.acompanante },
  { titulo: 'Hijos', valor: (f) => f.hijos },
  { titulo: 'Alergias', valor: (f) => f.alergias },
  { titulo: 'Alergias acompañante', valor: (f) => f.alergiasAcompanante },
  { titulo: 'Email', valor: (f) => f.email },
  { titulo: 'Teléfono', valor: (f) => f.telefono },
  { titulo: 'Fecha', valor: (f) => fecha(f.fecha) },
];

const COLUMNAS_MENSAJES = [
  { titulo: 'Fecha', valor: (f) => fecha(f.fecha) },
  { titulo: 'Nombre', valor: (f) => f.nombre },
  { titulo: 'Email', valor: (f) => f.email },
  { titulo: 'Teléfono', valor: (f) => f.telefono },
  { titulo: 'Mensaje', valor: (f) => f.mensaje },
];

export default function Panel({ token, alSalir }) {
  const confirmaciones = useDatos(useCallback(() => api.obtenerConfirmaciones(token), [token]), []);
  const mensajes = useDatos(useCallback(() => api.obtenerMensajes(token), [token]), []);
  const galeria = useDatos(api.obtenerGaleria, []);
  const [filtro, setFiltro] = useState('');
  const [error, setError] = useState('');

  const fallo = confirmaciones.error ?? mensajes.error;
  useEffect(() => {
    if (fallo?.estado === 401) alSalir();
  }, [fallo, alSalir]);

  const ejecutar = async (accion, recargar) => {
    setError('');
    try {
      await accion();
      recargar();
    } catch (e) {
      if (e.estado === 401) alSalir();
      else setError(e.message);
    }
  };

  const botonBorrar = (pregunta, accion, recargar) => (
    <Boton variante="secundario" onClick={() => window.confirm(pregunta) && ejecutar(accion, recargar)}>Borrar</Boton>
  );

  const subir = (evento) => {
    const { target } = evento;
    const fichero = target.files[0];
    if (fichero) ejecutar(() => api.subirImagen(fichero, token), galeria.recargar);
    target.value = '';
  };

  const filas = confirmaciones.datos.filter((f) => !filtro || f.asistire === filtro);
  const asistentes = confirmaciones.datos
    .filter((f) => f.asistire === 'S')
    .reduce((total, f) => total + 1 + f.hijos + (f.acompanante ? 1 : 0), 0);

  return (
    <div className="admin">
      <h1>Administración</h1>
      <p><Boton variante="secundario" onClick={alSalir}>Cerrar sesión</Boton></p>
      {(error || fallo) && <p className="aviso-error" role="alert">{error || fallo.message}</p>}

      <Card titulo={`Confirmaciones · ${asistentes} personas asistirán`}>
        <ComboBox
          etiqueta="Asistencia"
          valor={filtro}
          alCambiar={setFiltro}
          opciones={[{ valor: '', texto: 'Todas' }, { valor: 'S', texto: 'Asisten' }, { valor: 'N', texto: 'No asisten' }]}
        />
        <DataTable
          columnas={COLUMNAS_CONFIRMACIONES}
          filas={filas}
          nombreFichero="invitados"
          acciones={(f) => botonBorrar(
            `¿Borrar la confirmación de ${f.nombre} ${f.primerApellido}?`,
            () => api.borrarConfirmacion(f.id, token),
            confirmaciones.recargar,
          )}
        />
      </Card>

      <Card titulo="Mensajes">
        <DataTable
          columnas={COLUMNAS_MENSAJES}
          filas={mensajes.datos}
          nombreFichero="mensajes"
          acciones={(f) => botonBorrar('¿Borrar este mensaje?', () => api.borrarMensaje(f.id, token), mensajes.recargar)}
        />
      </Card>

      <Card titulo="Galería">
        <p>Añadir foto (JPEG, PNG o WebP, máximo 5 MB):</p>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={subir} />
        <div className="admin-fotos">
          {galeria.datos.map((foto) => (
            <figure key={foto.nombre}>
              <Imagen src={foto.url} alt="Foto subida" />
              {botonBorrar('¿Borrar esta foto?', () => api.borrarImagen(foto.nombre, token), galeria.recargar)}
            </figure>
          ))}
        </div>
      </Card>
    </div>
  );
}
