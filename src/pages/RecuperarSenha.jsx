cat << 'EOF' > src/pages/RecuperarSenha.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function RecuperarSenha() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setMensagem(`Instruções de redefinição enviadas para ${email}.`);
  };

  return (
    <section className="form-container">
      <h2>Recuperar Senha</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Digite seu e-mail cadastrado"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Enviar link</button>
      </form>
      {mensagem && <p className="sucesso-msg">{mensagem}</p>}
      <p>
        <Link to="/login">Voltar para o login</Link>
      </p>
    </section>
  );
}
EOF