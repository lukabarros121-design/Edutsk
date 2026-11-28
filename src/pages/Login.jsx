cat << 'EOF' > src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ usuariosCadastrados, onLogin }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const usuarioEncontrado = usuariosCadastrados.find(
      (u) => u.email === email && u.senha === senha
    );

    if (!usuarioEncontrado) {
      setErro("E-mail ou senha inválidos.");
      return;
    }

    setErro("");
    onLogin(usuarioEncontrado);
    navigate("/restrita");
  };

  return (
    <section className="form-container">
      <h2>Entrar no EcoDescarte</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        {erro && <p className="erro-msg">{erro}</p>}
        <button type="submit">Entrar</button>
      </form>
      <p>
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link> |{" "}
        <Link to="/recuperar-senha">Esqueci minha senha</Link>
      </p>
    </section>
  );
}
EOF

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ usuariosCadastrados, onLogin }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const usuarioEncontrado = usuariosCadastrados.find(
      (u) => u.email === email && u.senha === senha
    );

    if (!usuarioEncontrado) {
      setErro("E-mail ou senha inválidos.");
      return;
    }

    setErro("");
    onLogin(usuarioEncontrado);
    navigate("/restrita");
  };

  return (
    <section className="form-container">
      <h2>Entrar no EcoDescarte</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        {erro && <p className="erro-msg">{erro}</p>}
        <button type="submit">Entrar</button>
      </form>
      <p>
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link> |{" "}
        <Link to="/recuperar-senha">Esqueci minha senha</Link>
      </p>
    </section>
  );
}
