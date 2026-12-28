import { Card } from '../comunes/comunes.jsx';
import './Privacidad.css';

export default function Privacidad() {
  return (
    <div className="privacidad">
      <h1>Aviso de privacidad</h1>
      <Card>
        <p><strong>Responsables:</strong> Laura Martínez Lledó y Raúl Hernández Navarro.</p>
        <p><strong>Datos:</strong> nombre, apellidos, email, teléfono, acompañante, número de hijos, alergias o intolerancias y los mensajes que envíes.</p>
        <p><strong>Finalidad:</strong> organizar la boda y responder a tus consultas. Las alergias son datos de salud: solo se usan para preparar el menú, con tu consentimiento, y pueden comunicarse al servicio de catering.</p>
        <p><strong>Conservación:</strong> los datos se eliminarán como máximo tres meses después de la boda.</p>
        <p><strong>Tus derechos:</strong> puedes pedir consultar, corregir o borrar tus datos, o retirar tu consentimiento, desde el formulario de contacto.</p>
        <p><strong>Mapas:</strong> la sección «El lugar» carga mapas de Google, que puede usar sus propias cookies.</p>
      </Card>
    </div>
  );
}
