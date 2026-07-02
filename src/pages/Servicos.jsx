import React, { useState, useEffect } from "react";
import { servicoService } from "../services/api";

export default function Servicos({ setPagina }) {
  const [servicos, setServicos] = useState([]);
  const [descricao, setDescricao] = useState("");
  const [tipo, setTipo] = useState("");

  useEffect(() => {
    buscarServicos();
  }, []);

  const buscarServicos = async () => {
    try {
      const res = await servicoService.listar();
      setServicos(res.data);
    } catch (err) {
      console.error("Erro ao carregar serviços", err);
    }
  };

  const salvar = async () => {
    if (!descricao || !tipo) return alert("Preencha todos os campos!");

    try {
      await servicoService.criar({ descricao, tipo });
      setDescricao("");
      setTipo("");
      buscarServicos();
    } catch (err) {
      console.error("Erro ao salvar serviço", err);
    }
  };

  return (
    <main className="page">
      <button className="btn-voltar" onClick={() => setPagina("inicio")}>
        ← Voltar para Home
      </button>

      <div className="page-header">
        <span className="page-subtitle">Gerenciamento</span>
        <h1>Serviços</h1>
        <p>Cadastre e acompanhe os serviços realizados pela mineradora.</p>
      </div>

      <div className="card">
        <h3>Cadastrar serviço</h3>

        <div className="form-grid">
          <input
            type="text"
            placeholder="Descrição do serviço"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />

          <input
            type="text"
            placeholder="Tipo: Manutenção, extração..."
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={salvar}>
          Salvar serviço
        </button>
      </div>

      <section className="card">
        <h3>Serviços registrados</h3>

        {servicos.length === 0 && (
          <p className="vazio">Nenhum serviço registrado.</p>
        )}

        <ul className="lista">
          {servicos.map((s) => (
            <li key={s.id}>
              <strong>{s.descricao}</strong>
              <span className="tag">Tipo: {s.tipo}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}