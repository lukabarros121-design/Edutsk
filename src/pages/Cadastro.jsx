cat << 'EOF' > src/pages/Cadastro.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Cadastro({ onCadastrar }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim() || !email.includes("@") || senha.length < 4) {
      setErro("Preencha nome, e-mail válido e senha com no mínimo 4 caracteres.");
      return;
    }

    onCadastrar({ nome, email, senha });
    navigate("/login");
  };

  return (
    <section className="form-container">
      <h2>Criar Conta</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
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
        <button type="submit">Cadastrar</button>
      </form>
      <p>
        Já possui conta? <Link to="/login">Fazer login</Link>
      </p>
    </section>
  );
}
EOF