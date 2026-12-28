import { Card, Imagen } from '../comunes/comunes.jsx';
import './Novios.css';

export default function Novios() {
  return (
    <>
      <h1>Los novios</h1>
      <div className="novios">
        <Imagen src="/galeria/foto-02.jpg" alt="Laura y Raúl con sus instrumentos" />
        <div>
          <Card titulo="Laura Martínez Lledó y Raúl Hernández Navarro">
            <p>Somos músicos de la banda del Pasico de Torre Pacheco.</p>
          </Card>
          <Card titulo="Nuestra historia">
            {/* TODO: sustituir por la historia de los novios */}
            <p>
              Entre ensayos, conciertos y viajes hemos ido escribiendo nuestra propia partitura.
              El próximo 23 de octubre empieza un nuevo movimiento y queremos tocarlo contigo.
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
