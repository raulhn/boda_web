import { Link } from "react-router-dom";
import { useDatos } from "../../hooks/useDatos.js";
import { obtenerNumConfirmaciones } from "../../servicios/api.js";
import CuentaAtras from "../CuentaAtras/CuentaAtras.jsx";
import { Card, Imagen } from "../comunes/comunes.jsx";
import "./Inicio.css";

export default function Inicio() {
  const { datos: total } = useDatos(obtenerNumConfirmaciones, null);
  return (
    <div className="inicio">
      <h1>Laura &amp; Raúl</h1>
      <p className="inicio-fecha">Sábado 23 de octubre de 2027</p>
      <div className="inicio-foto">
        <Imagen
          src="/galeria/foto-03.jpg"
          alt="Laura y Raúl abrazados"
          loading="eager"
        />
      </div>
      <CuentaAtras />
      <div className="estrecha">
        <Card titulo="El día de la boda">
          <p>
            <strong>12:00</strong> · Ceremonia religiosa en la Parroquia Nuestra
            del Rosario de Torre Pacheco.
          </p>
          <p>
            <strong>14:30</strong> ·Cóctel de bienvenida y celebración en Finca
            Jurosa, El Jimenado.{" "}
          </p>
          <p>
            <Link to="/lugar">Ver mapa y cómo llegar</Link>
          </p>
        </Card>
        <p className="inicio-accion">
          <Link className="boton boton-principal" to="/confirmar">
            Confirmar asistencia
          </Link>
        </p>
        {total > 0 && (
          <p className="inicio-accion">
            Ya somos {total}{" "}
            {total === 1 ? "invitado confirmado" : "invitados confirmados"}.
          </p>
        )}
      </div>
    </div>
  );
}
