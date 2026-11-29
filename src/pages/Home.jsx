cat << 'EOF' > src/pages/Home.jsx
import { Link } from "react-router-dom";

export default function Home({ usuarioLogado }) {
  return (
    <section className="hero">
      <h1>Descarte consciente perto de você</h1>
      <p>
        Encontre pontos de coleta seletiva e agende o descarte correto de
        eletrônicos, recicláveis e óleo de cozinha.
      </p>
      <div className="hero-actions">
        <Link to="/coleta" className="btn-primary">
          Ver Pontos de Coleta
        </Link>
        <Link to={usuarioLogado ? "/restrita" : "/cadastro"} className="btn-secondary">
          {usuarioLogado ? "Ir para Área Restrita" : "Criar Conta"}
        </Link>
      </div>
    </section>
  );
}
EOF