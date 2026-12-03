import { NavLink, Link } from "react-router-dom";

export default function Header({ usuarioLogado, onLogout }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-logo">
          EcoDescarte
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            {usuarioLogado ? "Agendamentos" : "Início"}
          </NavLink>
          <NavLink to="/coleta">Pontos de Coleta</NavLink>
          <NavLink to="/guia">Guia de Resíduos</NavLink>
          <NavLink to="/sobre">Sobre o Projeto</NavLink>

          {usuarioLogado ? (
            <button type="button" onClick={onLogout} className="btn-logout">
              Sair ({usuarioLogado.nome.split(" ")[0]})
            </button>
          ) : (
            <>
              <NavLink to="/login">Entrar</NavLink>
              <NavLink to="/cadastro">Criar Conta</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}