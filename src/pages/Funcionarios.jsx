import React, { useState, useEffect } from "react";
import { funcionarioService } from "../services/api";

export default function Funcionarios({ setPagina }) {
  const [funcionarios, setFuncionarios] = useState([]);
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [setor, setSetor] = useState("");

  useEffect(() => {
    buscarFuncionarios();
  }, []);

  const buscarFuncionarios = async () => {
    try {
      const res = await funcionarioService.listar();
      setFuncionarios(res.data);
    } catch (err) {
      console.error("Erro ao carregar funcionários", err);
    }
  };

  const salvar = async () => {
    if (!nome || !cargo || !setor)
      return alert("Preencha todos os campos!");

    try {
      await funcionarioService.criar({ nome, cargo, setor });

      setNome("");
      setCargo("");
      setSetor("");

      buscarFuncionarios();
    } catch (err) {
      console.error("Erro ao salvar funcionário", err);
    }
  };

  return (
    <main className="page">
      <button className="btn-voltar" onClick={() => setPagina("inicio")}>
        ← Voltar para Home
      </button>

      <div className="page-header">
        <span className="page-subtitle">Gerenciamento</span>

        <h1>Funcionários</h1>

        <p>
          Cadastre e gerencie os colaboradores responsáveis pelas atividades da
          mineradora.
        </p>
      </div>

      <div className="card">
        <h3>Novo Funcionário</h3>

        <div className="form-grid">
          <input
            type="text"
            placeholder="Nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="text"
            placeholder="Cargo"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
          />

          <input
            type="text"
            placeholder="Setor"
            value={setor}
            onChange={(e) => setSetor(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={salvar}>
          Salvar funcionário
        </button>
      </div>

      <section className="card">
        <h3>Funcionários cadastrados</h3>

        {funcionarios.length === 0 && (
          <p className="vazio">Nenhum funcionário cadastrado.</p>
        )}

        <ul className="lista">
          {funcionarios.map((funcionario) => (
            <li key={funcionario.id}>
              <strong>{funcionario.nome}</strong>

              <span className="tag">
                {funcionario.cargo} • {funcionario.setor}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}