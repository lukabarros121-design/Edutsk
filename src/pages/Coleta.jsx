cat << 'EOF' > src/pages/Coleta.jsx
import { useState } from "react";

const PONTOS_COLETA = [
  {
    id: 1,
    nome: "Ecoponto Centro",
    bairro: "Centro",
    materiais: ["Eletrônicos", "Pilhas e Baterias"],
    horario: "Seg a Sex, 8h às 17h",
  },
  {
    id: 2,
    nome: "Estação Verde Bairro Novo",
    bairro: "Bairro Novo",
    materiais: ["Recicláveis", "Óleo de Cozinha"],
    horario: "Seg a Sáb, 7h às 18h",
  },
  {
    id: 3,
    nome: "Ponto Sustentável Campus",
    bairro: "Paulista",
    materiais: ["Eletrônicos", "Recicláveis"],
    horario: "Seg a Sex, 8h às 20h",
  },
];

export default function Coleta() {
  const [busca, setBusca] = useState("");
  const [materialFiltro, setMaterialFiltro] = useState("Todos");

  const pontosFiltrados = PONTOS_COLETA.filter((ponto) => {
    const bateBusca =
      ponto.nome.toLowerCase().includes(busca.toLowerCase()) ||
      ponto.bairro.toLowerCase().includes(busca.toLowerCase());
    const bateMaterial =
      materialFiltro === "Todos" || ponto.materiais.includes(materialFiltro);
    return bateBusca && bateMaterial;
  });

  return (
    <section className="painel-container">
      <h2>Pontos de Coleta</h2>

      <div className="filtros-bar">
        <input
          type="text"
          placeholder="Buscar por nome ou bairro..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <select
          value={materialFiltro}
          onChange={(e) => setMaterialFiltro(e.target.value)}
        >
          <option value="Todos">Todos os materiais</option>
          <option value="Eletrônicos">Eletrônicos</option>
          <option value="Recicláveis">Recicláveis</option>
          <option value="Óleo de Cozinha">Óleo de Cozinha</option>
          <option value="Pilhas e Baterias">Pilhas e Baterias</option>
        </select>
      </div>

      <div className="grid-cards">
        {pontosFiltrados.map((ponto) => (
          <article key={ponto.id} className="card-item">
            <h3>{ponto.nome}</h3>
            <p><strong>Bairro:</strong> {ponto.bairro}</p>
            <p><strong>Aceita:</strong> {ponto.materiais.join(", ")}</p>
            <p><strong>Horário:</strong> {ponto.horario}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
EOF