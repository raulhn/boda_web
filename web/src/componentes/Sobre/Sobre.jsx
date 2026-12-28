import { useEffect, useRef } from 'react';
import './Sobre.css';

export default function Sobre({ alTerminar }) {
  const terminar = useRef(alTerminar);

  useEffect(() => {
    const espera = setTimeout(() => terminar.current(), 4200);
    return () => clearTimeout(espera);
  }, []);

  return (
    <div className="sobre-fondo">
      <div className="sobre" aria-hidden="true">
        <div className="sobre-dorso" />
        <div className="sobre-carta">
          <span>Laura &amp; Raúl</span>
          <small>¡Nos casamos!</small>
          <small>23·10·2027</small>
        </div>
        <div className="sobre-frente" />
        <div className="sobre-solapa" />
        <div className="sobre-sello">L&amp;R</div>
      </div>
      <button type="button" className="sobre-saltar" onClick={alTerminar}>Saltar</button>
    </div>
  );
}
