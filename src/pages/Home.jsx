import { Link } from "react-router-dom";
import AreaRestrita from "./AreaRestrita";

export default function Home({ usuarioLogado }) {
  if (usuarioLogado) {
    return <AreaRestrita usuarioLogado={usuarioLogado} />;
  }

  return (
    <section className="painel-container">
      <div className="hero">
        <h1>Descarte consciente conectado à natureza</h1>
        <p>
          Localize pontos de coleta seletiva, consulte o guia de preparação de
          resíduos e agende seus descartes em poucos cliques.
        </p>
        <div className="hero-actions">
          <Link to="/coleta" className="btn-primary">
            Pontos de Coleta
          </Link>
          <Link to="/guia" className="btn-secondary">
            Guia de Resíduos
          </Link>
          <Link to="/sobre" className="btn-secondary">
            Sobre o Projeto
          </Link>
          <Link to="/login" className="btn-secondary">
            Entrar para Agendar
          </Link>
        </div>
      </div>
    </section>
  );
}