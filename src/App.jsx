import React, { useState } from 'react';
import Menu from './components/Menu';
import Inicio from './pages/Inicio';
import Equipamentos from './pages/Equipamentos';
import Cidades from './pages/Cidades';
import Funcionarios from './pages/Funcionarios';
import Servicos from './pages/Servicos';

function App() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <div className="app-shell">
      <Menu setPagina={setPagina} paginaAtual={pagina} />

      {pagina === 'inicio' && <Inicio setPagina={setPagina} />}
      {pagina === 'equipamentos' && <Equipamentos setPagina={setPagina} />}
      {pagina === 'cidades' && <Cidades setPagina={setPagina} />}
      {pagina === 'funcionarios' && <Funcionarios setPagina={setPagina} />}
      {pagina === 'servicos' && <Servicos setPagina={setPagina} />}
    </div>
  );
}

export default App;