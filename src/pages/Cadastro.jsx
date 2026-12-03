import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Cadastro({ usuariosCadastrados = [], onCadastrar }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim().toLowerCase();

    if (!nomeLimpo || !emailLimpo.includes("@") || senha.length < 4) {
      setErro("Preencha nome, e-mail válido e senha com pelo menos 4 caracteres.");
      return;
    }

    const jaExiste = usuariosCadastrados.some(
      (u) => u.email.toLowerCase() === emailLimpo
    );
    if (jaExiste) {
      setErro("Este e-mail já está cadastrado. Vá para a tela de login.");
      return;
    }

    onCadastrar({ nome: nomeLimpo, email: emailLimpo, senha });
    navigate("/login");
  };

  return (
    <section className="form-container">
      <h2>Criar Conta no EcoDescarte</h2>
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
          placeholder="Senha (mín. 4 caracteres)"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        {erro && <p className="erro-msg">{erro}</p>}
        <button type="submit">Cadastrar</button>
      </form>
      <p>
        Já tem conta? <Link to="/login">Fazer login</Link>
      </p>
    </section>
  );
}