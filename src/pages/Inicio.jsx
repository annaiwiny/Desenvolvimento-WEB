import React from "react";
import mineradora from "../imagens/mineradora.jpg";

export default function Inicio({ setPagina }) {
  return (
    <section
      className="home"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.45)), url(${mineradora})`,
      }}
    >
      <div className="home-content">
        <span className="subtitulo">Sistema Web</span>

        <h1>
          SISTEMA DE
          <br />
          MINERADORA
        </h1>

        <p>
          Plataforma desenvolvida para o gerenciamento de equipamentos,
          cidades, funcionários e serviços de uma mineradora.
        </p>

        <button className="btn-primary" onClick={() => setPagina("equipamentos")}>
          Acessar Sistema →
        </button>
      </div>
    </section>
  );
}