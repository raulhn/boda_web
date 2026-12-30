import { Card, Imagen } from "../comunes/comunes.jsx";
import "./Novios.css";

export default function Novios() {
  return (
    <>
      <h1>Los novios</h1>
      <div className="novios">
        <Imagen
          src="/galeria/foto-10.jpg"
          alt="Laura y Raúl con sus instrumentos"
        />
        <div>
          <Card titulo="Los novios">
            <p>
              Nos conocimos gracias a nuestra pasión compartida por la música,
              en la Banda del Pasico de Torre Pacheco, aunque nuestros caminos
              musicales habían sido muy diferentes. Laura comenzó a tocar la
              trompeta con tan solo seis años, convirtiendo su hobby en su
              vocación y actual profesión. Cuando nos conocimos, Laura estaba
              terminando sus estudios superiores de Trompeta y ejercía como
              profesora en la escuela de música. Raúl, tras graduarse como
              ingeniero informático, decidió comenzar su aventura musical en
              2017, aprendiendo a tocar el saxofón como afición, sin imaginar
              adónde le llevaría aquel nuevo hobby.
            </p>

            <p>
              Quienes nos conocéis bien sabéis que Laura es curiosa por
              naturaleza, eurofan incondicional y capaz de recordar aquel
              pequeño detalle que le contaste hace años y que tú mismo ya has
              olvidado. Raúl, por su parte, destaca por su paciencia y
              tranquilidad. No se rinde hasta encontrar la solución a cualquier
              problema, tanto dentro como fuera del trabajo, y es capaz de
              resolver un cubo de Rubik incluso con los ojos cerrados.
            </p>
          </Card>
          <Card titulo="Una fecha muy especial: 23/10">
            {/* TODO: sustituir por la historia de los novios */}
            <p>
              Lo que para uno era una afición y para la otra una vocación acabó
              siendo el punto de encuentro de nuestras vidas. Entre ensayos,
              conciertos, viajes y experiencias compartidas, el 23 de octubre de
              2021 comenzamos nuestra historia. Exactamente seis años después,
              el 23 de octubre de 2027, celebraremos nuestro aniversario
              dándonos el «sí, quiero», acompañados de todos vosotros. La música
              nos unió y ahora queremos que seáis parte del siguiente capítulo
              de nuestra historia. .
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
