import { useState } from "react";
import fotoFinca from "../../../Entrada de Finca Jurosa al atardecer.png";
import fotoIglesia from "../../../Iglesia del Rosario en acuarela.png";
import { BotonRadio, Card, Imagen } from "../comunes/comunes.jsx";
import "./Lugar.css";

const LUGARES = [
  {
    valor: "iglesia",
    texto: "Ceremonia",
    nombre: "Parroquia Nuestra Señora del Rosario de Torre Pacheco",
    busqueda: "Parroquia Nuestra Señora del Rosario, Torre Pacheco, Murcia",
    foto: fotoIglesia,
    textoFoto: "Ilustración de la Iglesia del Rosario",
  },
  {
    valor: "finca",
    texto: "Celebración",
    nombre: "Finca Jurosa, El Jimenado (Torre Pacheco)",
    busqueda: "Finca Jurosa, El Jimenado, 30708 Torre Pacheco, Murcia",
    foto: fotoFinca,
    textoFoto: "Entrada de Finca Jurosa al atardecer",
  },
];

export default function Lugar() {
  const [elegido, setElegido] = useState("iglesia");
  const lugar = LUGARES.find((l) => l.valor === elegido);
  const destino = encodeURIComponent(lugar.busqueda);

  return (
    <div className="lugar">
      <h1>El lugar</h1>
      <BotonRadio
        nombre="lugar"
        opciones={LUGARES}
        valor={elegido}
        alCambiar={setElegido}
      />
      <Card
        titulo={lugar.nombre}
        style={{ width: "100%", maxWidth: "600px", margin: "0 auto" }}
      >
        <Imagen className="lugar-foto" src={lugar.foto} alt={lugar.textoFoto} />
        <iframe
          key={elegido}
          title={`Mapa de ${lugar.nombre}`}
          src={`https://www.google.com/maps?q=${destino}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <p>
          <a
            className="boton boton-principal"
            target="_blank"
            rel="noreferrer"
            href={`https://www.google.com/maps/dir/?api=1&destination=${destino}`}
          >
            Cómo llegar
          </a>
        </p>
      </Card>
    </div>
  );
}
