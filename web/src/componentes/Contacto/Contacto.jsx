import { useState } from 'react';
import { Link } from 'react-router-dom';
import { enviarMensaje } from '../../servicios/api.js';
import { Boton, Card, Checkbox, EntradaTexto } from '../comunes/comunes.jsx';
import './Contacto.css';

const INICIAL = { nombre: '', email: '', telefono: '', mensaje: '', privacidad: false };

export default function Contacto() {
  const [datos, setDatos] = useState(INICIAL);
  const [estado, setEstado] = useState({ enviando: false, error: '', enviado: false });
  const cambiar = (campo) => (valor) => setDatos((d) => ({ ...d, [campo]: valor }));

  const enviar = async (evento) => {
    evento.preventDefault();
    setEstado({ enviando: true, error: '', enviado: false });
    try {
      await enviarMensaje(datos);
      setDatos(INICIAL);
      setEstado({ enviando: false, error: '', enviado: true });
    } catch (error) {
      setEstado({ enviando: false, error: error.message, enviado: false });
    }
  };

  return (
    <div className="estrecha contacto">
      <h1>Contacto</h1>
      <Card>
        <form onSubmit={enviar}>
          <EntradaTexto etiqueta="Nombre" valor={datos.nombre} alCambiar={cambiar('nombre')} required maxLength={100} />
          <EntradaTexto etiqueta="Email" type="email" valor={datos.email} alCambiar={cambiar('email')} required maxLength={255} />
          <EntradaTexto etiqueta="Teléfono" type="tel" valor={datos.telefono} alCambiar={cambiar('telefono')} maxLength={30} />
          <EntradaTexto etiqueta="¿En qué podemos ayudarte?" multilinea valor={datos.mensaje} alCambiar={cambiar('mensaje')} required maxLength={2000} />
          <Checkbox marcado={datos.privacidad} alCambiar={cambiar('privacidad')} required>
            Acepto el <Link to="/privacidad" target="_blank">aviso de privacidad</Link>.
          </Checkbox>
          {estado.error && <p className="aviso-error" role="alert">{estado.error}</p>}
          {estado.enviado && <p className="contacto-ok" role="status">Mensaje enviado. Te responderemos pronto.</p>}
          <Boton type="submit" disabled={estado.enviando}>{estado.enviando ? 'Enviando…' : 'Enviar mensaje'}</Boton>
        </form>
      </Card>
    </div>
  );
}
