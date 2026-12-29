import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Menu.css";

const SECCIONES = [
  ["/", "Inicio"],
  ["/novios", "Los novios"],
  ["/lugar", "El lugar"],
  ["/galeria", "Galería"],
  ["/confirmar", "Confirmar asistencia"],
  ["/regalos", "Regalos y Contacto"],
];

export default function Menu() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="menu">
      <button
        type="button"
        className="menu-boton"
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
      >
        ☰ Menú
      </button>
      <nav className={abierto ? "abierto" : ""}>
        {SECCIONES.map(([ruta, nombre]) => (
          <NavLink key={ruta} to={ruta} end onClick={() => setAbierto(false)}>
            {nombre}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
