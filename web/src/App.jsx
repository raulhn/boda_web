import { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Admin from "./componentes/Admin/Admin.jsx";
import Confirmacion from "./componentes/Confirmacion/Confirmacion.jsx";
import Contacto from "./componentes/Contacto/Contacto.jsx";
import Galeria from "./componentes/Galeria/Galeria.jsx";
import Inicio from "./componentes/Inicio/Inicio.jsx";
import Lugar from "./componentes/Lugar/Lugar.jsx";
import Menu from "./componentes/Menu/Menu.jsx";
import Novios from "./componentes/Novios/Novios.jsx";
import Privacidad from "./componentes/Privacidad/Privacidad.jsx";
import Sobre from "./componentes/Sobre/Sobre.jsx";
import Regalo from "./componentes/Regalo/Regalo.jsx";
import "./App.css";

export default function App() {
  const { pathname } = useLocation();
  // Decided once per page load, so navigating inside the app never replays it
  const [sobre, setSobre] = useState(
    () =>
      !pathname.startsWith("/admin") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  return (
    <>
      {sobre && <Sobre alTerminar={() => setSobre(false)} />}
      <div inert={sobre}>
        <Menu />
        <div className="fondo-boda">
          <main key={pathname} className="pagina">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/novios" element={<Novios />} />
              <Route path="/lugar" element={<Lugar />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/confirmar" element={<Confirmacion />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/privacidad" element={<Privacidad />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/regalos" element={<Regalo />} />
              <Route path="*" element={<Inicio />} />
            </Routes>
          </main>
        </div>
        <footer className="pie">Laura &amp; Raúl · 23·10·2027</footer>
      </div>
    </>
  );
}
