import { useCuentaAtras } from '../../hooks/useCuentaAtras.js';
import './CuentaAtras.css';

export default function CuentaAtras() {
  const { terminada, ...tiempo } = useCuentaAtras();
  if (terminada) return <p className="cuenta-fin">¡Ha llegado el gran día!</p>;
  return (
    <div className="cuenta" role="timer">
      {Object.entries(tiempo).map(([unidad, cantidad]) => (
        <div key={unidad}>
          <strong>{cantidad}</strong>
          <span>{unidad === 'dias' ? 'días' : unidad}</span>
        </div>
      ))}
    </div>
  );
}
