import React, { useState, useEffect } from "react";
import { equipamentoService } from "../services/api";

export default function Equipamentos({ setPagina }) {
  const [equipamentos, setEquipamentos] = useState([]);
  const [nome, setNome] = useState("");
  const [setor, setSetor] = useState("");

  useEffect(() => {
    buscarEquipamentos();
  }, []);

  const buscarEquipamentos = async () => {
    try {
      const res = await equipamentoService.listar();
      setEquipamentos(res.data);
    } catch (err) {
      console.error("Erro ao carregar equipamentos", err);
    }
  };

  const salvar = async () => {
    if (!nome || !setor) return alert("Preencha todos os campos!");

    try {
      await equipamentoService.criar({ nome, setor });
      setNome("");
      setSetor("");
      buscarEquipamentos();
    } catch (err) {
      console.error("Erro ao salvar equipamento", err);
    }
  };

  return (
    <main className="page">
      <button className="btn-voltar" onClick={() => setPagina("inicio")}>
        ← Voltar para Home
      </button>

      <div className="page-header">
        <span className="page-subtitle">Gerenciamento</span>
        <h1>Equipamentos</h1>
        <p>
          Cadastre e acompanhe os equipamentos utilizados nas operações da
          mineradora.
        </p>
      </div>

      <div className="card">
        <h3>Novo Equipamento</h3>

        <div className="form-grid">
          <input
            type="text"
            placeholder="Nome do equipamento"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="text"
            placeholder="Setor (Ex.: Extração)"
            value={setor}
            onChange={(e) => setSetor(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={salvar}>
          Salvar equipamento
        </button>
      </div>

      <section className="card">
        <h3>Equipamentos cadastrados</h3>

        {equipamentos.length === 0 && (
          <p className="vazio">Nenhum equipamento cadastrado.</p>
        )}

        <ul className="lista">
          {equipamentos.map((eq) => (
            <li key={eq.id}>
              <strong>{eq.nome}</strong>

              <span className="tag">
                Setor: {eq.setor}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}