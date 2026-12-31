import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { confirmarAsistencia } from "../../servicios/api.js";
import { obtenerNumConfirmaciones } from "../../servicios/api.js";
import {
  Boton,
  BotonRadio,
  Card,
  Checkbox,
  EntradaTexto,
} from "../comunes/comunes.jsx";
import Regalo from "../Regalo/Regalo.jsx";
import "./Confirmacion.css";
import { useDatos } from "../../hooks/useDatos.js";

const PERSONA = {
  nombre: "",
  primerApellido: "",
  segundoApellido: "",
  alergias: "",
};
const INICIAL = {
  ...PERSONA,
  asistire: "",
  email: "",
  telefono: "",
  hijos: "0",
  conAcompanante: false,
  privacidad: false,
};

// crypto.randomUUID is only available over HTTPS
const nuevaClave = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");

const nombreCompleto = (p) =>
  [p.nombre, p.primerApellido, p.segundoApellido].filter(Boolean).join(" ");

export default function Confirmacion() {
  const { datos: total } = useDatos(obtenerNumConfirmaciones, null);

  const [datos, setDatos] = useState(INICIAL);
  const [acompanante, setAcompanante] = useState(PERSONA);
  const [estado, setEstado] = useState({
    enviando: false,
    error: "",
    enviado: false,
  });
  const clave = useRef(null);
  const revision = useRef(null);
  const asiste = datos.asistire === "S";
  const conAcompanante = asiste && datos.conAcompanante;

  // A retry of identical data keeps its key; any edit makes it a new submission
  const cambiar = (campo) => (valor) => {
    clave.current = null;
    setDatos((d) => ({ ...d, [campo]: valor }));
  };
  const cambiarAcompanante = (campo) => (valor) => {
    clave.current = null;
    setAcompanante((a) => ({ ...a, [campo]: valor }));
  };

  const revisar = (evento) => {
    evento.preventDefault();
    setEstado({ enviando: false, error: "", enviado: false });
    revision.current.showModal();
  };

  const enviar = async () => {
    setEstado({ enviando: true, error: "", enviado: false });
    clave.current ??= nuevaClave();
    const { conAcompanante: _, hijos, ...resto } = datos;
    try {
      await confirmarAsistencia({
        ...resto,
        hijos: Number(hijos),
        acompanante: conAcompanante ? acompanante : null,
        idempotencyKey: clave.current,
      });
      setEstado({ enviando: false, error: "", enviado: true });
    } catch (error) {
      setEstado({ enviando: false, error: error.message, enviado: false });
    }
    revision.current?.close();
  };

  if (estado.enviado) {
    return (
      <div className="estrecha">
        <h1>¡Gracias!</h1>
        <Card>
          <p>
            Hemos registrado tu respuesta.{" "}
            {asiste ? "¡Nos vemos en la boda!" : "Te echaremos de menos."}
          </p>
          <p>
            Si necesitas cambiar algo, <Link to="/contacto">escríbenos</Link>.
          </p>
        </Card>
      </div>
    );
  }

  const camposPersona = (persona, alCambiar, quien) => (
    <>
      <EntradaTexto
        etiqueta={`Nombre${quien}`}
        valor={persona.nombre}
        alCambiar={alCambiar("nombre")}
        required
        maxLength={100}
      />
      <EntradaTexto
        etiqueta={`Primer apellido${quien}`}
        valor={persona.primerApellido}
        alCambiar={alCambiar("primerApellido")}
        required
        maxLength={100}
      />
      <EntradaTexto
        etiqueta={`Segundo apellido${quien}`}
        valor={persona.segundoApellido}
        alCambiar={alCambiar("segundoApellido")}
        maxLength={100}
      />
    </>
  );

  return (
    <div className="estrecha confirmacion">
      <h1>Confirmar asistencia</h1>
      <div style={{ display: "flex", justifyContent: "center" }}>
        {total > 0 && (
          <p className="inicio-accion">
            Ya somos {total}{" "}
            {total === 1 ? "invitado confirmado" : "invitados confirmados"}.
          </p>
        )}
      </div>

      <Card>
        <form onSubmit={revisar}>
          <BotonRadio
            leyenda="¿Vendrás?"
            nombre="asistire"
            required
            opciones={[
              { valor: "S", texto: "Sí, asistiré" },
              { valor: "N", texto: "No podré ir" },
            ]}
            valor={datos.asistire}
            alCambiar={cambiar("asistire")}
          />
          {camposPersona(datos, cambiar, "")}
          <EntradaTexto
            etiqueta="Email"
            type="email"
            valor={datos.email}
            alCambiar={cambiar("email")}
            required
            maxLength={255}
          />
          <EntradaTexto
            etiqueta="Teléfono"
            type="tel"
            valor={datos.telefono}
            alCambiar={cambiar("telefono")}
            maxLength={30}
          />

          {asiste && (
            <>
              <EntradaTexto
                etiqueta="Alergias o intolerancias (tuyas y de tus hijos)"
                valor={datos.alergias}
                alCambiar={cambiar("alergias")}
                maxLength={255}
              />
              <EntradaTexto
                etiqueta="Número de hijos que vienen contigo"
                type="number"
                min="0"
                step="1"
                valor={datos.hijos}
                alCambiar={cambiar("hijos")}
                required
              />
              <Checkbox
                marcado={datos.conAcompanante}
                alCambiar={cambiar("conAcompanante")}
              >
                Vendré con acompañante
              </Checkbox>
            </>
          )}
          {conAcompanante && (
            <fieldset className="confirmacion-acompanante">
              <legend>Acompañante</legend>
              {camposPersona(
                acompanante,
                cambiarAcompanante,
                " del acompañante",
              )}
              <EntradaTexto
                etiqueta="Alergias o intolerancias del acompañante"
                valor={acompanante.alergias}
                alCambiar={cambiarAcompanante("alergias")}
                maxLength={255}
              />
            </fieldset>
          )}

          <Regalo />
          <Checkbox
            marcado={datos.privacidad}
            alCambiar={cambiar("privacidad")}
            required
          >
            Acepto el{" "}
            <Link to="/privacidad" target="_blank">
              aviso de privacidad
            </Link>
            , incluido el uso de los datos sobre alergias para organizar el
            menú.
          </Checkbox>
          {estado.error && (
            <p className="aviso-error" role="alert">
              {estado.error}
            </p>
          )}

          <Boton type="submit">Enviar</Boton>
        </form>
      </Card>

      <dialog ref={revision} className="confirmacion-revision">
        <h2>Revisa tu respuesta</h2>
        <dl>
          <dt>Asistencia</dt>
          <dd>{asiste ? "Sí, asistiré" : "No podré ir"}</dd>
          <dt>Nombre</dt>
          <dd>{nombreCompleto(datos)}</dd>
          <dt>Email</dt>
          <dd>{datos.email}</dd>
          <dt>Teléfono</dt>
          <dd>{datos.telefono || "—"}</dd>
          {asiste && (
            <>
              <dt>Alergias</dt>
              <dd>{datos.alergias || "—"}</dd>
              <dt>Hijos</dt>
              <dd>{datos.hijos}</dd>
              <dt>Acompañante</dt>
              <dd>{conAcompanante ? nombreCompleto(acompanante) : "—"}</dd>
              {conAcompanante && (
                <>
                  <dt>Sus alergias</dt>
                  <dd>{acompanante.alergias || "—"}</dd>
                </>
              )}
            </>
          )}
        </dl>
        <p>
          Una vez enviada, para cambiarla tendrás que contactar con los novios.
        </p>
        <Boton
          variante="secundario"
          onClick={() => revision.current.close()}
          disabled={estado.enviando}
        >
          Corregir
        </Boton>{" "}
        <Boton onClick={enviar} disabled={estado.enviando}>
          {estado.enviando ? "Enviando…" : "Confirmar"}
        </Boton>
      </dialog>
    </div>
  );
}
