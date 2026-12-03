import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AreaRestrita({ usuarioLogado }) {
  const [agendamentos, setAgendamentos] = useState(() => {
    const salvos = localStorage.getItem("ecodescarte_agendamentos");
    if (salvos) {
      try {
        return JSON.parse(salvos);
      } catch {
        // fallback abaixo
      }
    }
    return [
      {
        id: 1,
        material: "Eletrônicos",
        local: "Ecoponto Centro",
        data: "2026-12-05",
      },
    ];
  });

  const [material, setMaterial] = useState("");
  const [local, setLocal] = useState("");
  const [data, setData] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "ecodescarte_agendamentos",
      JSON.stringify(agendamentos)
    );
  }, [agendamentos]);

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
          Agendamentos de Coleta
          {usuarioLogado?.nome ? ` — Olá, ${usuarioLogado.nome}` : ""}
        </h2>
        <p>
          Registre e gerencie seus descartes abaixo. Precisa conferir onde
          entregar ou como separar? Acesse em um clique{" "}
          <Link to="/coleta" style={{ color: "#7bc48d", fontWeight: 600 }}>
            Pontos de Coleta
          </Link>{" "}
          ou{" "}
          <Link to="/guia" style={{ color: "#7bc48d", fontWeight: 600 }}>
            Guia de Resíduos
          </Link>
          .
        </p>
      </div>

      <form onSubmit={handleSalvar} className="filtros-bar">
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
          {editandoId ? "Salvar Alteração" : "Agendar Coleta"}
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
    </section>
  );
}