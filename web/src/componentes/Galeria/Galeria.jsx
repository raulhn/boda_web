import { useRef, useState } from 'react';
import { useDatos } from '../../hooks/useDatos.js';
import { obtenerGaleria } from '../../servicios/api.js';
import { Boton, Imagen } from '../comunes/comunes.jsx';
import './Galeria.css';

const INICIALES = Array.from({ length: 10 }, (_, i) => `/galeria/foto-${String(i + 1).padStart(2, '0')}.jpg`);

export default function Galeria() {
  const { datos: subidas } = useDatos(obtenerGaleria, []);
  const [ampliada, setAmpliada] = useState(null);
  const visor = useRef(null);
  const fotos = [...INICIALES, ...subidas.map((s) => s.url)];

  const ampliar = (url) => {
    setAmpliada(url);
    visor.current.showModal();
  };

  return (
    <>
      <h1>Galería</h1>
      <div className="galeria">
        {fotos.map((url, i) => (
          <button type="button" key={url} onClick={() => ampliar(url)}>
            <Imagen src={url} alt={`Foto ${i + 1} de Laura y Raúl`} />
          </button>
        ))}
      </div>
      <dialog ref={visor} className="galeria-visor" onClick={() => visor.current.close()}>
        {ampliada && <img src={ampliada} alt="Foto ampliada" />}
        <Boton>Cerrar</Boton>
      </dialog>
    </>
  );
}
