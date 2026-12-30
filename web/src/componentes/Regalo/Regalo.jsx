import "./Regalo.css";
import { LuCopy } from "react-icons/lu";
import { Imagen } from "../comunes/comunes.jsx";

export default function Regalo() {
  const iban = "ES84 0182 1051 1402 0251 4124";

  return (
    <div className="card-regalo">
      <p style={{ color: "#4E62A6", textAlign: "center" }}>
        <b>Si queréis tener un detalle 🎁</b>
      </p>

      <p>
        Compartir este día con vosotros es lo más importante para nosotros. Si
        queréis contribuir a hacer posible esta celebración tan especial y
        ayudarnos a seguir construyendo nuestro futuro juntos, podéis hacerlo a
        través del siguiente número de cuenta.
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
            marginLeft: "10px",
          }}
        >
          <LuCopy />
        </button>
      </div>
    </div>
  );
}
