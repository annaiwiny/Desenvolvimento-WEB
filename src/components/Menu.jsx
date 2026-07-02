import React from "react";

export default function Menu({ setPagina, paginaAtual }) {
  const paginas = [
    { id: "inicio", label: "Home" },
    { id: "equipamentos", label: "Equipamentos" },
    { id: "cidades", label: "Cidades" },
    { id: "funcionarios", label: "Funcionários" },
    { id: "servicos", label: "Serviços" },
  ];

  return (
    <nav className={`navbar ${paginaAtual === "inicio" ? "home-nav" : ""}`}>
      <div className="logo">
        <span>⛏️</span>
        <h3>Mineradora</h3>
      </div>

      <div className="menu-links">
        {paginas.map((p) => (
          <button
            key={p.id}
            onClick={() => setPagina(p.id)}
            className={paginaAtual === p.id ? "active" : ""}
          >
            {p.label}
          </button>
        ))}
      </div>
    </nav>
  );
}