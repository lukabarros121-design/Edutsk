const PILARES_PROJETO = [
  {
    id: 1,
    titulo: "Problema Enfrentado",
    tag: "Diagnóstico Urbano",
    descricao:
      "Grande parte dos resíduos recicláveis, eletrônicos e óleos domésticos ainda acaba no lixo comum por falta de informação clara sobre onde descartar cada material e como prepará-lo corretamente.",
  },
  {
    id: 2,
    titulo: "Solução Proposta pelo EcoDescarte",
    tag: "Tecnologia Verde",
    descricao:
      "Reunir em uma única plataforma web acessível o catálogo de ecopontos filtrável por categoria, um guia educativo objetivo e um painel pessoal para agendar e acompanhar entregas.",
  },
  {
    id: 3,
    titulo: "Logística Reversa e Economia Circular",
    tag: "Impacto Ambiental",
    descricao:
      "Ao direcionar materiais para cooperativas e pontos licenciados, o projeto ajuda a evitar a contaminação do solo e da água, reinserindo matérias-primas na cadeia produtiva.",
  },
];

const FUNCIONALIDADES_MVP = [
  {
    id: 1,
    titulo: "Mapa e Filtro de Pontos de Coleta",
    tag: "Consulta Pública",
    descricao:
      "Pesquisa rápida por bairro, nome do ecoponto ou tipo de resíduo aceito (eletrônicos, óleo de cozinha, recicláveis e pilhas), com status de funcionamento.",
  },
  {
    id: 2,
    titulo: "Autenticação e Contas Individuais",
    tag: "Acesso Personalizado",
    descricao:
      "Sistema de cadastro, login e recuperação de senha que libera o painel de agendamentos diretamente na página inicial do usuário autenticado.",
  },
  {
    id: 3,
    titulo: "Gestão Completa de Agendamentos",
    tag: "CRUD Interativo",
    descricao:
      "Permite registrar novos descartes com material, ponto de entrega e data prevista, além de editar ou excluir agendamentos a qualquer momento.",
  },
];

const INTEGRANTES = [
  {
    nome: "Luka Gabriel",
    papel: "Desenvolvimento Front-end, Rotas e Deploy",
    detalhe:
      "Estruturação da aplicação React + Vite, integração das rotas protegidas, persistência local e publicação contínua na Vercel.",
  },
  {
    nome: "Yuri Miguel",
    papel: "Arquitetura de Componentes e Experiência do Usuário",
    detalhe:
      "Organização dos fluxos de navegação, estruturação dos cartões informativos e validação das telas de consulta e agendamento.",
  },
  {
    nome: "Marcús Vinícius",
    papel: "Modelagem de Conteúdo, Testes e Documentação",
    detalhe:
      "Curadoria das diretrizes ambientais do guia de resíduos, testes de usabilidade e documentação técnica do projeto.",
  },
];

export default function Sobre() {
  return (
    <section className="painel-container">
      <div className="painel-banner">
        <h2>Sobre o Projeto EcoDescarte</h2>
        <p>
          O <strong>EcoDescarte</strong> nasceu com o propósito de tornar o
          descarte consciente mais simples, transparente e acessível para a
          comunidade. Role a tela para conhecer a motivação ambiental, os
          recursos da plataforma e a equipe responsável pelo desenvolvimento.
        </p>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#7bc48d" }}>
          Propósito e Relevância Socioambiental
        </h3>
        <div className="grid-cards">
          {PILARES_PROJETO.map((pilar) => (
            <article key={pilar.id} className="card-item">
              <div className="card-header">
                <h3>{pilar.titulo}</h3>
                <span className="status-badge">{pilar.tag}</span>
              </div>
              <p>{pilar.descricao}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#7bc48d" }}>
          Recursos Disponíveis na Plataforma
        </h3>
        <div className="grid-cards">
          {FUNCIONALIDADES_MVP.map((func) => (
            <article key={func.id} className="card-item">
              <div className="card-header">
                <h3>{func.titulo}</h3>
                <span className="status-badge">{func.tag}</span>
              </div>
              <p>{func.descricao}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#7bc48d" }}>
          Equipe de Desenvolvimento
        </h3>
        <div className="grid-cards">
          {INTEGRANTES.map((membro) => (
            <article key={membro.nome} className="card-item">
              <div className="card-header">
                <h3>{membro.nome}</h3>
                <span className="status-badge">Equipe EcoDescarte</span>
              </div>
              <p>
                <strong>Atuação:</strong> {membro.papel}
              </p>
              <p>{membro.detalhe}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}