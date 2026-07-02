import React, { useState, useEffect } from "react";
import { cidadeService } from "../services/api";

export default function Cidades({ setPagina }) {
  const [cidades, setCidades] = useState([]);
  const [nome, setNome] = useState("");

  useEffect(() => {
    buscarCidades();
  }, []);

  const buscarCidades = async () => {
    try {
      const res = await cidadeService.listar();
      setCidades(res.data);
    } catch (err) {
      console.error("Erro ao carregar cidades", err);
    }
  };

  const salvar = async () => {
    if (!nome) return alert("Informe o nome da cidade!");

    try {
      await cidadeService.criar({ nome });
      setNome("");
      buscarCidades();
    } catch (err) {
      console.error("Erro ao salvar cidade", err);
    }
  };

  return (
    <main className="page">
      <button className="btn-voltar" onClick={() => setPagina("inicio")}>
        ← Voltar para Home
      </button>

      <div className="page-header">
        <span className="page-subtitle">Gerenciamento</span>
        <h1>Cidades</h1>
        <p>
          Gerencie as cidades onde a mineradora possui operações ou atua com
          seus serviços.
        </p>
      </div>

      <div className="card">
        <h3>Nova Cidade</h3>

        <input
          type="text"
          placeholder="Nome da cidade"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <button className="btn-primary" onClick={salvar}>
          Salvar cidade
        </button>
      </div>

      <section className="card">
        <h3>Cidades cadastradas</h3>

        {cidades.length === 0 && (
          <p className="vazio">Nenhuma cidade cadastrada.</p>
        )}

        <ul className="lista">
          {cidades.map((cidade) => (
            <li key={cidade.id}>
              <strong>{cidade.nome}</strong>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}