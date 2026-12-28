import { useId, useMemo, useState } from 'react';
import writeExcelFile from 'write-excel-file/browser';
import './comunes.css';

export function EntradaTexto({ etiqueta, valor, alCambiar, multilinea = false, ...resto }) {
  const id = useId();
  const Control = multilinea ? 'textarea' : 'input';
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}{resto.required && ' *'}</label>
      <Control id={id} value={valor} onChange={(e) => alCambiar(e.target.value)} {...resto} />
    </div>
  );
}

export function Card({ titulo, children }) {
  return (
    <section className="tarjeta">
      {titulo && <h3>{titulo}</h3>}
      {children}
    </section>
  );
}

export function Boton({ variante = 'principal', type = 'button', ...resto }) {
  return <button type={type} className={`boton boton-${variante}`} {...resto} />;
}

export function BotonRadio({ leyenda, nombre, opciones, valor, alCambiar, required }) {
  return (
    <fieldset className="radios">
      <legend>{leyenda}{required && ' *'}</legend>
      {opciones.map((opcion) => (
        <label key={opcion.valor} className={valor === opcion.valor ? 'activa' : ''}>
          <input
            type="radio"
            name={nombre}
            value={opcion.valor}
            checked={valor === opcion.valor}
            required={required}
            onChange={() => alCambiar(opcion.valor)}
          />
          {opcion.texto}
        </label>
      ))}
    </fieldset>
  );
}

export function Checkbox({ children, marcado, alCambiar, ...resto }) {
  return (
    <label className="casilla">
      <input type="checkbox" checked={marcado} onChange={(e) => alCambiar(e.target.checked)} {...resto} />
      <span>{children}</span>
    </label>
  );
}

export function ComboBox({ etiqueta, opciones, valor, alCambiar }) {
  const id = useId();
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <select id={id} value={valor} onChange={(e) => alCambiar(e.target.value)}>
        {opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
      </select>
    </div>
  );
}

export function Imagen({ src, alt, ...resto }) {
  return <img className="imagen" src={src} alt={alt} loading="lazy" decoding="async" {...resto} />;
}

/** columnas: [{ titulo, valor: (fila) => string | number }] */
export function DataTable({ columnas, filas, nombreFichero, acciones }) {
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState(null);

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    const filtradas = filas.filter((fila) => !termino
      || columnas.some((c) => String(c.valor(fila) ?? '').toLowerCase().includes(termino)));
    if (!orden) return filtradas;
    const { valor } = columnas[orden.columna];
    return filtradas.sort((a, b) => orden.sentido
      * String(valor(a) ?? '').localeCompare(String(valor(b) ?? ''), 'es', { numeric: true }));
  }, [columnas, filas, busqueda, orden]);

  const ordenar = (columna) => setOrden((o) => ({ columna, sentido: o?.columna === columna ? -o.sentido : 1 }));

  // Text goes in as String cells, so Excel never evaluates guest input as a formula
  const exportar = () => writeExcelFile([
    columnas.map((c) => ({ value: c.titulo, fontWeight: 'bold' })),
    ...visibles.map((fila) => columnas.map((c) => {
      const value = c.valor(fila) ?? '';
      return { value, type: typeof value === 'number' ? Number : String };
    })),
  ], { columns: columnas.map(() => ({ width: 22 })) }).toFile(`${nombreFichero}.xlsx`);

  return (
    <div>
      <div className="tabla-barra">
        <EntradaTexto etiqueta="Buscar" type="search" valor={busqueda} alCambiar={setBusqueda} />
        <Boton onClick={exportar} disabled={!visibles.length}>Exportar a Excel</Boton>
      </div>
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              {columnas.map((c, i) => (
                <th key={c.titulo} aria-sort={orden?.columna === i ? (orden.sentido > 0 ? 'ascending' : 'descending') : undefined}>
                  <button type="button" onClick={() => ordenar(i)}>{c.titulo}</button>
                </th>
              ))}
              {acciones && <th />}
            </tr>
          </thead>
          <tbody>
            {visibles.map((fila) => (
              <tr key={fila.id}>
                {columnas.map((c) => <td key={c.titulo}>{c.valor(fila)}</td>)}
                {acciones && <td>{acciones(fila)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!visibles.length && <p>No hay datos que mostrar.</p>}
    </div>
  );
}
