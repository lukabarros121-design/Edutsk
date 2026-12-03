import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import RotaProtegida from './components/RotaProtegida';
import Home from './pages/Home';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import RecuperarSenha from './pages/RecuperarSenha';
import AreaRestrita from './pages/AreaRestrita';
import Coleta from './pages/Coleta';
import GuiaResiduos from './pages/GuiaResiduos';
import Sobre from './pages/Sobre';
import './App.css';

const USUARIOS_INICIAIS = [
  { nome: 'Luka Gabriel', email: 'luka@ecodescarte.com', senha: '123456' },
  { nome: 'Yuri Miguel', email: 'yuri@ecodescarte.com', senha: '123456' },
  { nome: 'Marcús Vinícius', email: 'marcus@ecodescarte.com', senha: '123456' }
];

export default function App() {
  const [usuarios, setUsuarios] = useState(() => {
    const salvos = localStorage.getItem('ecodescarte_usuarios');
    if (!salvos) return USUARIOS_INICIAIS;
    try {
      const parsed = JSON.parse(salvos);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : USUARIOS_INICIAIS;
    } catch {
      return USUARIOS_INICIAIS;
    }
  });

  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    const logado = localStorage.getItem('ecodescarte_logado');
    try {
      return logado ? JSON.parse(logado) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('ecodescarte_usuarios', JSON.stringify(usuarios));
  }, [usuarios]);

  useEffect(() => {
    if (usuarioLogado) {
      localStorage.setItem('ecodescarte_logado', JSON.stringify(usuarioLogado));
    } else {
      localStorage.removeItem('ecodescarte_logado');
    }
  }, [usuarioLogado]);

  const handleCadastrar = (novoUsuario) => {
    setUsuarios((prev) => [...prev, novoUsuario]);
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Header usuarioLogado={usuarioLogado} onLogout={() => setUsuarioLogado(null)} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home usuarioLogado={usuarioLogado} />} />
            <Route path="/coleta" element={<Coleta />} />
            <Route path="/guia" element={<GuiaResiduos />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route
              path="/login"
              element={<Login usuariosCadastrados={usuarios} onLogin={setUsuarioLogado} />}
            />
            <Route
              path="/cadastro"
              element={
                <Cadastro
                  usuariosCadastrados={usuarios}
                  onCadastrar={handleCadastrar}
                />
              }
            />
            <Route path="/recuperar-senha" element={<RecuperarSenha />} />
            <Route
              path="/restrita"
              element={
                <RotaProtegida usuarioLogado={usuarioLogado}>
                  <AreaRestrita usuarioLogado={usuarioLogado} />
                </RotaProtegida>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}