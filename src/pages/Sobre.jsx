export default function Sobre() {
  return (
    <section className="painel-container">
      <div className="painel-banner">
        <h2>Sobre o EcoDescarte</h2>
        <p>
          O <strong>EcoDescarte</strong> é uma plataforma web desenvolvida para
          aproximar moradores dos pontos de coleta seletiva da região,
          incentivando a logística reversa e o agendamento organizado de
          descartes domésticos.
        </p>
      </div>

      <div className="grid-cards">
        <article className="card-item">
          <div className="card-header">
            <h3>Missão Ambiental</h3>
            <span className="status-badge">Sustentabilidade</span>
          </div>
          <p>
            Reduzir o descarte irregular de eletrônicos, óleo de cozinha e
            materiais recicláveis por meio de informação acessível e mapas de
            pontos ativos.
          </p>
        </article>

        <article className="card-item">
          <div className="card-header">
            <h3>Como Funciona</h3>
            <span className="status-badge">Passo a Passo</span>
          </div>
          <p>
            Consulte os ecopontos disponíveis por bairro ou tipo de material,
            siga o guia de preparação e registre seu agendamento na página
            inicial após entrar na sua conta.
          </p>
        </article>

        <article className="card-item">
          <div className="card-header">
            <h3>Equipe Desenvolvedora</h3>
            <span className="status-badge">Projeto Acadêmico</span>
          </div>
          <p>
            Desenvolvido por <strong>Luka Gabriel</strong>,{" "}
            <strong>Yuri Miguel</strong> e <strong>Marcús Vinícius</strong>.
          </p>
        </article>
      </div>
    </section>
  );
}