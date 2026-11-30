const GUIAS_ECODESCARTE = [
  {
    id: 1,
    titulo: "Eletrônicos e Linha Doméstica",
    tag: "Logística Reversa",
    descricao:
      "Celulares, cabos, carregadores, teclados e pequenos eletrodomésticos contêm metais pesados que não devem ir para o lixo comum. Leve-os higienizados aos ecopontos parceiros.",
  },
  {
    id: 2,
    titulo: "Óleo de Cozinha Usado",
    tag: "Prevenção Hídrica",
    descricao:
      "Um litro de óleo descartado na pia pode contaminar milhares de litros de água e entupir redes pluviais. Armazene em garrafa PET bem fechada e entregue nos pontos de coleta.",
  },
  {
    id: 3,
    titulo: "Pilhas e Baterias Portáteis",
    tag: "Resíduo Perigoso",
    descricao:
      "Pilhas e baterias devem ser isoladas com fita nos polos antes do descarte para evitar curto-circuito e vazamento químico no solo.",
  },
  {
    id: 4,
    titulo: "Recicláveis Secos (Papel, Plástico, Vidro e Metal)",
    tag: "Economia Circular",
    descricao:
      "Enxágue embalagens com restos de alimentos, separe o vidro em caixa protegida e encaminhe para cooperativas e estações verdes.",
  },
];

export default function GuiaResiduos() {
  return (
    <section className="painel-container">
      <div className="painel-banner">
        <h2>Guia de Separação e Descarte de Resíduos</h2>
        <p>
          Consulte rapidamente como preparar cada categoria de material antes de
          levar até um ponto de coleta seletiva.
        </p>
      </div>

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
    </section>
  );
}