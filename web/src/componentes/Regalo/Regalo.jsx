import "./Regalo.css";
import { LuCopy } from "react-icons/lu";
export default function Regalo() {
  return (
    <div className="card-regalo">
      <p style={{ color: "#D42E15", justifyContent: "center" }}>
        <b>Si queréis tener un detalle </b>
      </p>
      <p>
        Compartir este día con vosotros es lo más importante para nosotros. Si
        queréis contribuir a hacer posible esta celebración tan especial y
        ayudarnos a seguir construyendo nuestro futuro juntos, podéis hacerlo a
        través del siguiente número de cuenta.
      </p>
      <div style={{ justifyContent: "center" }}>
        <b> ES84 0182 1051 1402 0251 4124</b>{" "}
        <button
          className="boton-copia"
          onClick={() =>
            navigator.clipboard.writeText("ES84 0182 1051 1402 0251 4124")
          }
          style={{
            textDecoration: "none",
            border: "none",
            background: "none",
            cursor: "pointer",
          }}
        >
          <LuCopy />
        </button>
      </div>
    </div>
  );
}
