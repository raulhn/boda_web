import { useRef } from "react";
import sobreVideo from "../../../assets/sobre.mp4";
import "./Sobre.css";

export default function Sobre({ alTerminar }) {
  const video = useRef(null);

  const iniciar = () => {
    video.current?.play();
  };

  return (
    <div className="sobre-fondo">
      <div
        className="sobre-video-contenedor"
        role="button"
        tabIndex="0"
        onClick={iniciar}
        onKeyDown={(evento) => {
          if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            iniciar();
          }
        }}
        aria-label="Abrir la invitación"
      >
        <video
          ref={video}
          className="sobre-video"
          src={sobreVideo}
          playsInline
          preload="auto"
          onEnded={alTerminar}
        />
        <span className="sobre-video-ayuda">
          Pulsa para abrir la invitación
        </span>
      </div>
    </div>
  );
}
