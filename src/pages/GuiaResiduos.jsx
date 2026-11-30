const GUIAS_DETALHADOS = [
  {
    id: 1,
    titulo: "Resíduos Eletrônicos e Linha Doméstica (E-Lixo)",
    tag: "Logística Reversa",
    tempoDegradacao: "Mais de 400 anos no meio ambiente",
    oQueAceita:
      "Celulares, notebooks, tablets, cabos, carregadores, fontes, teclados, mouses, roteadores, controles remotos e pequenos eletrodomésticos.",
    comoPreparar:
      "Apague dados pessoais de celulares e computadores antes da entrega, desconecte cabos soltos, remova pilhas internas quando possível e acondicione itens quebrados em caixa ou sacola firme.",
    naoFazer:
      "Nunca descarte no lixo comum nem quebre telas de monitores ou lâmpadas fluorescentes, pois liberam metais pesados como chumbo, mercúrio e cádmio no solo.",
  },
  {
    id: 2,
    titulo: "Óleo de Cozinha Usado e Gorduras Vegetais",
    tag: "Prevenção Hídrica",
    tempoDegradacao: "Contamina até 25 mil litros de água por litro descartado",
    oQueAceita:
      "Óleo de soja, girassol, canola, milho, azeite usado em frituras e gordura vegetal resfriada.",
    comoPreparar:
      "Espere o óleo esfriar completamente após o uso, coe para retirar restos de alimentos e despeje com auxílio de um funil dentro de uma garrafa PET transparente com tampa bem rosqueada.",
    naoFazer:
      "Jamais despeje óleo quente ou frio na pia, no ralo ou no vaso sanitário: além de poluir rios e lençóis freáticos, provoca entupimento severo nas tubulações.",
  },
  {
    id: 3,
    titulo: "Pilhas, Baterias Portáteis e Acumuladores",
    tag: "Resíduo Perigoso",
    tempoDegradacao: "100 a 500 anos com liberação de metais tóxicos",
    oQueAceita:
      "Pilhas alcalinas e comuns (AA, AAA, C, D, 9V), baterias de celular, baterias de notebook, baterias de ferramentas e baterias recarregáveis.",
    comoPreparar:
      "Cole um pedaço de fita isolante ou fita adesiva nos polos positivo e negativo de cada pilha ou bateria para impedir contato metálico e risco de curto-circuito durante o transporte.",
    naoFazer:
      "Não amasse, perfure, incinere ou misture pilhas estufadas com recicláveis secos; guarde em recipiente plástico rígido longe de umidade até a entrega.",
  },
  {
    id: 4,
    titulo: "Recicláveis Secos (Papel, Plástico, Vidro e Metal)",
    tag: "Economia Circular",
    tempoDegradacao: "De 6 meses (papel) a mais de 4.000 anos (vidro)",
    oQueAceita:
      "Garrafas PET, embalagens de produtos de limpeza, latas de alumínio e aço, caixas de papelão, cadernos sem espiral, potes e garrafas de vidro.",
    comoPreparar:
      "Passe uma água rápida para remover restos orgânicos, deixe secar antes de ensacar, amasse latas e caixas para reduzir volume e embale cacos de vidro em jornal grosso ou caixa identificada.",
    naoFazer:
      "Não misture papel engordurado (como caixas de pizza sujas), papel higiênico, esponjas, espelhos ou cerâmicas na coleta seletiva seca.",
  },
];

const ETAPAS_PREPARACAO = [
  {
    passo: "01. Separação na Origem",
    detalhe:
      "Mantenha ao menos dois recipientes separados em casa: um para resíduos orgânicos/rejeitos e outro exclusivo para materiais recicláveis secos e limpos.",
  },
  {
    passo: "02. Higienização e Secagem",
    detalhe:
      "Embalagens sujas com restos de comida atraem vetores e contaminam fardos inteiros de papel e plástico nas cooperativas. Uma rápida limpeza garante o reaproveitamento.",
  },
  {
    passo: "03. Acondicionamento Seguro",
    detalhe:
      "Materiais cortantes (vidros quebrados, latas abertas) e itens energizados (pilhas e baterias) devem ser protegidos para evitar acidentes com coletores e triadores.",
  },
  {
    passo: "04. Destinação no Ecoponto",
    detalhe:
      "Consulte a aba Pontos de Coleta para confirmar quais materiais cada unidade recebe e registre seu agendamento na tela inicial após fazer login.",
  },
];

export default function GuiaResiduos() {
  return (
    <section className="painel-container">
      <div className="painel-banner">
        <h2>Guia Completo de Separação e Descarte de Resíduos</h2>
        <p>
          Role a página para conferir as orientações detalhadas por tipo de
          material, cuidados de segurança no transporte, impactos ambientais e o
          passo a passo para preparar seus resíduos antes de levá-los a um
          ecoponto.
        </p>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#7bc48d" }}>
          Categorias de Resíduos e Regras de Descarte
        </h3>
        <div className="grid-cards">
          {GUIAS_DETALHADOS.map((guia) => (
            <article key={guia.id} className="card-item">
              <div className="card-header">
                <h3>{guia.titulo}</h3>
                <span className="status-badge">{guia.tag}</span>
              </div>
              <p>
                <strong>Impacto sem descarte correto:</strong>{" "}
                {guia.tempoDegradacao}.
              </p>
              <p>
                <strong>O que pode ser entregue:</strong> {guia.oQueAceita}
              </p>
              <p>
                <strong>Como preparar:</strong> {guia.comoPreparar}
              </p>
              <p>
                <strong>O que evitar:</strong> {guia.naoFazer}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: "14px", color: "#7bc48d" }}>
          Fluxo Recomendado em 4 Etapas
        </h3>
        <div className="grid-cards">
          {ETAPAS_PREPARACAO.map((etapa) => (
            <article key={etapa.passo} className="card-item">
              <div className="card-header">
                <h3>{etapa.passo}</h3>
                <span className="status-badge">Boas Práticas</span>
              </div>
              <p>{etapa.detalhe}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="painel-banner">
        <h2>Dica Rápida antes de Sair de Casa</h2>
        <p>
          Sempre verifique o horário de funcionamento do ponto de coleta
          escolhido e, caso tenha grande volume de eletrônicos ou óleo, utilize a
          área de <strong>Agendamentos de Coleta</strong> na página inicial após
          entrar na sua conta para organizar a entrega.
        </p>
      </div>
    </section>
  );
}