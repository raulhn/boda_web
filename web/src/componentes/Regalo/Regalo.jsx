
import "./Regalo.css";
import { LuCopy } from "react-icons/lu";

export default function Regalo() {
  const iban = "ES84 0182 1051 1402 0251 4124";

  return (
    <div className="card-regalo">

      <p style={{ color: "#4E62A6", textAlign: "center" }}>
        <b>Si queréis tener un detalle 🎁</b>
      </p>

      <p>
        Compartir este día con vosotros es lo más importante
        para nosotros. Si queréis contribuir a hacer posible
        esta celebración tan especial y ayudarnos a seguir
        construyendo nuestro futuro juntos, podéis hacerlo
        a través del siguiente número de cuenta.
      </p>

      <div style={{ textAlign: "center" }}>
        <b>{iban}</b>
        <button
          className="boton-copia"
          onClick={() => navigator.clipboard.writeText(iban)}
          style={{
            border: "none",
            background: "none",
            cursor: "pointer",
            marginLeft: "10px"
          }}
        >
          <LuCopy />
        </button>
      </div>

      <hr style={{
        border: "none",
        borderTop: "1px solid #cccccc",
        margin: "30px 0"
      }} />

      <p style={{ color: "#4E62A6", textAlign: "center" }}>
        <b>Estamos en contacto</b>
      </p>

      <p>
        Si tenéis alguna duda sobre la boda, necesitáis
        información adicional o queréis comentarnos cualquier
        detalle, no dudéis en poneros en contacto con nosotros.
        ¡Estaremos encantados de ayudaros!
      </p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginTop: "20px"
      }}>

        <a
          href="https://wa.me/34687188103"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "#4E62A6",
            color: "white",
            padding: "12px 25px",
            borderRadius: "25px",
            textDecoration: "none"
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
            textDecoration: "none"
          }}
        >
          Raúl · WhatsApp 
        </a>

      </div>

      <p style={{
        textAlign: "center",
        color: "#4E62A6",
        marginTop: "30px"
      }}>
        ¡Nos vemos el 23 de octubre!
      </p>

    </div>
  );
}
