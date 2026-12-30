import "./Contacto.css";
import { Imagen } from "../comunes/comunes.jsx";

export default function Contacto() {
  return (
    <div className="estrecha contacto">
      <Imagen
        src="/img/Tarjeta_floral_acuarela_de_agradecimiento.png"
        alt="Laura y Raúl con sus instrumentos"
      />
      <p style={{ color: "#4E62A6", textAlign: "center" }}>
        <b>Estamos en contacto</b>
      </p>

      <p>
        Si tenéis alguna duda sobre la boda, necesitáis información adicional o
        queréis comentarnos cualquier detalle, no dudéis en poneros en contacto
        con nosotros. ¡Estaremos encantados de ayudaros!
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <a
          href="https://wa.me/34687188103"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "#4E62A6",
            color: "white",
            padding: "12px 25px",
            borderRadius: "25px",
            textDecoration: "none",
          }}
        >
          Laura · WhatsApp
        </a>

        <a
          href="https://wa.me/34618068559"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "#4E62A6",
            color: "white",
            padding: "12px 25px",
            borderRadius: "25px",
            textDecoration: "none",
          }}
        >
          Raúl · WhatsApp
        </a>
      </div>

      <p
        style={{
          textAlign: "center",
          color: "#4E62A6",
          marginTop: "30px",
        }}
      >
        ¡Nos vemos el 23 de octubre!
      </p>

      <p style={{ color: "#4E62A6", textAlign: "center" }}>
        <b>Siguiente aventura: Hasta el fin del mundo</b>
      </p>
      <Imagen
        src="/img/argentina.jpg"
        alt="Laura y Raúl con sus instrumentos"
      />
    </div>
  );
}
