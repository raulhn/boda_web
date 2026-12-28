import { useState } from 'react';
import { iniciarSesion } from '../../servicios/api.js';
import { Boton, Card, EntradaTexto } from '../comunes/comunes.jsx';

export default function Login({ alEntrar }) {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const enviar = async (evento) => {
    evento.preventDefault();
    setError('');
    try {
      const { token } = await iniciarSesion(usuario, password);
      alEntrar(token);
    } catch (fallo) {
      setError(fallo.message);
    }
  };

  return (
    <div className="estrecha">
      <h1>Administración</h1>
      <Card>
        <form onSubmit={enviar}>
          <EntradaTexto etiqueta="Usuario" valor={usuario} alCambiar={setUsuario} autoComplete="username" required />
          <EntradaTexto etiqueta="Contraseña" type="password" valor={password} alCambiar={setPassword} autoComplete="current-password" required />
          {error && <p className="aviso-error" role="alert">{error}</p>}
          <Boton type="submit">Entrar</Boton>
        </form>
      </Card>
    </div>
  );
}
