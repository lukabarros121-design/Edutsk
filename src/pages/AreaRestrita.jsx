import { useState } from "react";

const GUIAS_ECODESCARTE = [
  {
    id: 1,
    titulo: "Eletrônicos e Linha Doméstica",
    tag: "Logística Reversa",
    descricao:
      "Celulares, cabos, carregadores, teclados e pequenos eletrodomésticos contêm metais que não devem ir para o lixo comum. Leve-os higienizados e sem pilhas soltas aos ecopontos parceiros.",
  },
  {
    id: 2,
    titulo: "Óleo de Cozinha Usado",
    tag: "Prevenção Hídrica",
    descricao:
      "Um litro de óleo descartado na pia pode contaminar milhares de litros de água e entupir tubulações. Armazene em garrafa PET bem fechada e entregue nos pontos de coleta.",
  },
  {
    id: 3,
    titulo: "Pilhas, Baterias e Recicláveis",
    tag: "Economia Circular",
    descricao:
      "Separe papel, plástico, vidro e metal secos e limpos. Pilhas e baterias devem ser embaladas com fita nos polos antes do descarte para evitar curto-circuito e vazamento.",
  },
];

export default function AreaRestrita({ usuarioLogado }) {
  const [agendamentos, setAgendamentos] = useState([
    {
      id: 1,
      material: "Eletrônicos",
      local: "Ecoponto Centro",
      data: "2026-12-02",
    },
  ]);
  const [material, setMaterial] = useState("");
  const [local, setLocal] = useState("");
  const [data, setData] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const handleSalvar = (e) => {
    e.preventDefault();
    if (!material.trim() || !local.trim() || !data) return;

    if (editandoId) {
      setAgendamentos(
        agendamentos.map((item) =>
          item.id === editandoId ? { ...item, material, local, data } : item
        )
      );
      setEditandoId(null);
    } else {
      setAgendamentos([
        ...agendamentos,
        { id: Date.now(), material, local, data },
      ]);
    }

    setMaterial("");
    setLocal("");
    setData("");
  };

  const handleEditar = (item) => {
    setEditandoId(item.id);
    setMaterial(item.material);
    setLocal(item.local);
    setData(item.data);
  };

  const handleExcluir = (id) => {
    setAgendamentos(agendamentos.filter((item) => item.id !== id));
  };

  return (
    <section className="painel-container">
      <div className="painel-banner">
        <h2>
          Bem-vindo ao EcoDescarte
          {usuarioLogado?.nome ? `, ${usuarioLogado.nome}` : ""}!
        </h2>
        <p>
          O <strong>EcoDescarte</strong> conecta moradores a pontos de coleta
          seletiva e facilita o planejamento do descarte consciente de
          resíduos urbanos, reduzindo impactos ambientais e apoiando a
          reciclagem local.
        </p>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#124b2e" }}>
          Guia de Informações sobre o EcoDescarte
        </h3>
        <div className="grid-cards">
          {GUIAS_ECODESCARTE.map((guia) => (
            <article key={guia.id} className="card-item">
              <div className="card-header">
                <h3>{guia.titulo}</h3>
                <span className="status-badge">{guia.tag}</span>
              </div>
              <p>{guia.descricao}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#124b2e" }}>
          Meus Agendamentos de Coleta
        </h3>

        <form onSubmit={handleSalvar} className="filtros-bar" style={{ marginBottom: "18px" }}>
          <input
            type="text"
            placeholder="Resíduo (ex.: Eletrônicos, Óleo)"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Ponto de coleta"
            value={local}
            onChange={(e) => setLocal(e.target.value)}
            required
          />
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />
          <button type="submit">
            {editandoId ? "Salvar Alteração" : "Novo Agendamento"}
          </button>
        </form>

        <div className="grid-cards">
          {agendamentos.map((item) => (
            <article key={item.id} className="card-item">
              <div className="card-header">
                <h3>{item.material}</h3>
                <span className="status-badge">Agendado</span>
              </div>
              <p>
                <strong>Ponto:</strong> {item.local}
              </p>
              <p>
                <strong>Data:</strong> {item.data}
              </p>
              <div className="card-actions">
                <button type="button" onClick={() => handleEditar(item)}>
                  Editar
                </button>
                <button type="button" onClick={() => handleExcluir(item.id)}>
                  Excluir
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}