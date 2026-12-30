import { useCallback, useState } from "react";
import Login from "./Login.jsx";
import Panel from "./Panel.jsx";
import "./Admin.css";
import { logout } from "../../servicios/api.js";

const CLAVE = "boda-token";

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem(CLAVE));

  const entrar = (nuevo) => {
    setToken(nuevo);
  };
  const salir = useCallback(async () => {
    try {
      await logout();
      setToken(null);
    } catch (e) {
      console.error("Error al cerrar sesión:", e);
    }
  }, []);

  return token ? (
    <Panel token={token} alSalir={salir} />
  ) : (
    <Login alEntrar={entrar} />
  );
}
