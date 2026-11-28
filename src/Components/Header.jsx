import { Link } from "react-router-dom";

export default function Header({ usuarioLogado, onLogout }) {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">🌿 EcoDescarte</Link>
      </div>

      <nav className="nav-links">
        <Link to="/">Início</Link>
        <Link to="/coleta">Pontos de Coleta</Link>
        <Link to="/restrita">Área Restrita</Link>

        {usuarioLogado ? (
          <>
            <span className="user-badge">Olá, {usuarioLogado.nome}</span>
            <button type="button" onClick={onLogout} className="btn-sair">
              Sair
            </button>
          </>
        ) : (
          <Link to="/login">Entrar</Link>
        )}
      </nav>
    </header>
  );
}