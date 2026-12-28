import { useCallback, useState } from 'react';
import Login from './Login.jsx';
import Panel from './Panel.jsx';
import './Admin.css';

const CLAVE = 'boda-token';

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem(CLAVE));

  const entrar = (nuevo) => {
    sessionStorage.setItem(CLAVE, nuevo);
    setToken(nuevo);
  };
  const salir = useCallback(() => {
    sessionStorage.removeItem(CLAVE);
    setToken(null);
  }, []);

  return token ? <Panel token={token} alSalir={salir} /> : <Login alEntrar={entrar} />;
}
