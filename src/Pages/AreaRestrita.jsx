import { useState } from "react";

export default function AreaRestrita() {
  const [agendamentos, setAgendamentos] = useState([
    { id: 1, material: "Eletrônicos", local: "Ecoponto Centro", data: "2026-11-30" },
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
      <h2>Área Restrita — Meus Agendamentos</h2>

      <form onSubmit={handleSalvar} className="filtros-bar">
        <input
          type="text"
          placeholder="Tipo de resíduo (ex.: Pilhas, Óleo)"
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
          {editandoId ? "Salvar Edição" : "Agendar Coleta"}
        </button>
      </form>

      <div className="grid-cards">
        {agendamentos.map((item) => (
          <article key={item.id} className="card-item">
            <h3>{item.material}</h3>
            <p><strong>Local:</strong> {item.local}</p>
            <p><strong>Data:</strong> {item.data}</p>
            <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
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